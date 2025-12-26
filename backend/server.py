from fastapi import FastAPI, APIRouter, HTTPException, Request, Header
from fastapi.responses import Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest
import aiohttp

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Stripe API Key
STRIPE_API_KEY = os.environ.get('STRIPE_API_KEY', 'sk_test_emergent')

# ==================== MODELS ====================

class PrayerRequestCreate(BaseModel):
    name: str
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    message: str
    prayer_type: str = "general"  # general, healing, guidance, thanksgiving

class PrayerRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    message: str
    prayer_type: str
    status: str = "pending"  # pending, prayed_for, answered
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class DonationCreate(BaseModel):
    donor_name: Optional[str] = None
    email: Optional[EmailStr] = None
    amount: float
    currency: str = "usd"
    host_url: str

class Donation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    donor_name: Optional[str] = None
    email: Optional[str] = None
    amount: float
    currency: str
    session_id: Optional[str] = None
    payment_status: str = "pending"  # pending, paid, failed, expired
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EventCreate(BaseModel):
    title: str
    description: str
    date: str
    time: str
    location: str
    image_url: Optional[str] = None

class Event(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    date: str
    time: str
    location: str
    image_url: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GalleryPhotoCreate(BaseModel):
    title: str
    image_url: str
    description: Optional[str] = None
    category: str = "ministry"  # ministry, worship, community, events

class GalleryPhoto(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    image_url: str
    description: Optional[str] = None
    category: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str

class AdminUser(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str = Field(default_factory=lambda: f"user_{uuid.uuid4().hex[:12]}")
    email: str
    name: str
    picture: Optional[str] = None
    google_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    session_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# ==================== HELPER FUNCTIONS ====================

async def get_current_user(request: Request, authorization: Optional[str] = Header(None)) -> Optional[Dict]:
    """Get current user from session_token (cookie or header)"""
    session_token = request.cookies.get('session_token')
    
    # Fallback to Authorization header
    if not session_token and authorization:
        if authorization.startswith('Bearer '):
            session_token = authorization.replace('Bearer ', '')
    
    if not session_token:
        return None
    
    # Find session
    session_doc = await db.user_sessions.find_one({"session_token": session_token}, {"_id": 0})
    if not session_doc:
        return None
    
    # Check expiry
    expires_at = session_doc["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        return None
    
    # Get user
    user_doc = await db.admin_users.find_one({"user_id": session_doc["user_id"]}, {"_id": 0})
    return user_doc

async def require_auth(request: Request, authorization: Optional[str] = Header(None)) -> Dict:
    """Require authentication"""
    user = await get_current_user(request, authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user

# ==================== AUTH ROUTES ====================

class LoginRequest(BaseModel):
    username: str
    password: str

# Admin credentials (in production, these should be hashed in database)
ADMIN_USERNAME = "HeavenlyNature"
ADMIN_PASSWORD = "26@HNM"

@api_router.post("/auth/login")
async def admin_login(login_data: LoginRequest, response: Response):
    """Admin login with username and password"""
    if login_data.username != ADMIN_USERNAME or login_data.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    
    # Check if admin user exists in database
    user_doc = await db.admin_users.find_one({"username": ADMIN_USERNAME}, {"_id": 0})
    
    if not user_doc:
        # Create admin user on first login
        new_user = AdminUser(
            email="admin@heavenlynature.org",
            name="Heavenly Nature Admin",
            picture=None,
            google_id=None
        )
        user_dict = new_user.model_dump()
        user_dict['username'] = ADMIN_USERNAME
        user_dict['created_at'] = user_dict['created_at'].isoformat()
        await db.admin_users.insert_one(user_dict)
        user_doc = user_dict
    
    # Create session token
    session_token = str(uuid.uuid4())
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    
    new_session = UserSession(
        user_id=user_doc['user_id'],
        session_token=session_token,
        expires_at=expires_at
    )
    session_dict = new_session.model_dump()
    session_dict['expires_at'] = session_dict['expires_at'].isoformat()
    session_dict['created_at'] = session_dict['created_at'].isoformat()
    await db.user_sessions.insert_one(session_dict)
    
    # Set httpOnly cookie
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=7 * 24 * 60 * 60,  # 7 days
        path="/"
    )
    
    # Return user data
    return {
        "user_id": user_doc['user_id'],
        "email": user_doc.get('email', 'admin@heavenlynature.org'),
        "name": user_doc.get('name', 'Heavenly Nature Admin'),
        "username": ADMIN_USERNAME,
        "session_token": session_token
    }

@api_router.get("/auth/me")
async def get_me(request: Request, authorization: Optional[str] = Header(None)):
    """Get current user info"""
    user = await require_auth(request, authorization)
    return user

@api_router.post("/auth/logout")
async def logout(request: Request, authorization: Optional[str] = Header(None)):
    """Logout user"""
    user = await require_auth(request, authorization)
    session_token = request.cookies.get('session_token')
    if session_token:
        await db.user_sessions.delete_one({"session_token": session_token})
    return {"message": "Logged out successfully"}

# ==================== PRAYER REQUESTS ====================

@api_router.post("/prayer-requests", response_model=PrayerRequest)
async def create_prayer_request(prayer: PrayerRequestCreate):
    """Submit a prayer request"""
    prayer_obj = PrayerRequest(**prayer.model_dump())
    doc = prayer_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.prayer_requests.insert_one(doc)
    return prayer_obj

@api_router.get("/prayer-requests", response_model=List[PrayerRequest])
async def get_prayer_requests(request: Request, authorization: Optional[str] = Header(None)):
    """Get all prayer requests (admin only)"""
    await require_auth(request, authorization)
    
    prayers = await db.prayer_requests.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for prayer in prayers:
        if isinstance(prayer['created_at'], str):
            prayer['created_at'] = datetime.fromisoformat(prayer['created_at'])
    return prayers

@api_router.patch("/prayer-requests/{prayer_id}/status")
async def update_prayer_status(
    prayer_id: str,
    status: str,
    request: Request,
    authorization: Optional[str] = Header(None)
):
    """Update prayer request status (admin only)"""
    await require_auth(request, authorization)
    
    result = await db.prayer_requests.update_one(
        {"id": prayer_id},
        {"$set": {"status": status}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Prayer request not found")
    return {"message": "Status updated"}

# ==================== DONATIONS / STRIPE ====================

@api_router.post("/donations/create-checkout")
async def create_donation_checkout(donation: DonationCreate):
    """Create Stripe checkout session for donation"""
    
    # Initialize Stripe
    webhook_url = f"{donation.host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    # Create checkout session
    success_url = f"{donation.host_url}/donation-success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{donation.host_url}/donate"
    
    metadata = {
        "donor_name": donation.donor_name or "Anonymous",
        "email": donation.email or "",
        "donation_type": "one_time"
    }
    
    checkout_request = CheckoutSessionRequest(
        amount=donation.amount,
        currency=donation.currency,
        success_url=success_url,
        cancel_url=cancel_url,
        metadata=metadata
    )
    
    session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Store donation record
    donation_obj = Donation(
        donor_name=donation.donor_name,
        email=donation.email,
        amount=donation.amount,
        currency=donation.currency,
        session_id=session.session_id,
        payment_status="pending"
    )
    
    doc = donation_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.donations.insert_one(doc)
    
    return {"url": session.url, "session_id": session.session_id}

@api_router.get("/donations/status/{session_id}")
async def get_donation_status(session_id: str):
    """Get donation status by checking Stripe"""
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url="")
    
    try:
        status: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
        
        # Update database
        update_data = {
            "payment_status": status.payment_status
        }
        
        await db.donations.update_one(
            {"session_id": session_id},
            {"$set": update_data}
        )
        
        return {
            "status": status.status,
            "payment_status": status.payment_status,
            "amount": status.amount_total / 100,  # Convert from cents
            "currency": status.currency
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhooks"""
    body = await request.body()
    signature = request.headers.get("Stripe-Signature")
    
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url="")
    
    try:
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Update donation record
        if webhook_response.payment_status == "paid":
            await db.donations.update_one(
                {"session_id": webhook_response.session_id},
                {"$set": {"payment_status": "paid"}}
            )
        
        return {"received": True}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/donations", response_model=List[Donation])
async def get_donations(request: Request, authorization: Optional[str] = Header(None)):
    """Get all donations (admin only)"""
    await require_auth(request, authorization)
    
    donations = await db.donations.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for donation in donations:
        if isinstance(donation['created_at'], str):
            donation['created_at'] = datetime.fromisoformat(donation['created_at'])
    return donations

# ==================== EVENTS ====================

@api_router.post("/events", response_model=Event)
async def create_event(event: EventCreate, request: Request, authorization: Optional[str] = Header(None)):
    """Create event (admin only)"""
    await require_auth(request, authorization)
    
    event_obj = Event(**event.model_dump())
    doc = event_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.events.insert_one(doc)
    return event_obj

@api_router.get("/events", response_model=List[Event])
async def get_events():
    """Get all events"""
    events = await db.events.find({}, {"_id": 0}).sort("date", 1).to_list(1000)
    for event in events:
        if isinstance(event['created_at'], str):
            event['created_at'] = datetime.fromisoformat(event['created_at'])
    return events

@api_router.delete("/events/{event_id}")
async def delete_event(event_id: str, request: Request, authorization: Optional[str] = Header(None)):
    """Delete event (admin only)"""
    await require_auth(request, authorization)
    
    result = await db.events.delete_one({"id": event_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Event not found")
    return {"message": "Event deleted"}

# ==================== GALLERY ====================

@api_router.post("/gallery", response_model=GalleryPhoto)
async def create_photo(photo: GalleryPhotoCreate, request: Request, authorization: Optional[str] = Header(None)):
    """Add photo to gallery (admin only)"""
    await require_auth(request, authorization)
    
    photo_obj = GalleryPhoto(**photo.model_dump())
    doc = photo_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.gallery_photos.insert_one(doc)
    return photo_obj

@api_router.get("/gallery", response_model=List[GalleryPhoto])
async def get_gallery():
    """Get all gallery photos"""
    photos = await db.gallery_photos.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for photo in photos:
        if isinstance(photo['created_at'], str):
            photo['created_at'] = datetime.fromisoformat(photo['created_at'])
    return photos

@api_router.delete("/gallery/{photo_id}")
async def delete_photo(photo_id: str, request: Request, authorization: Optional[str] = Header(None)):
    """Delete photo from gallery (admin only)"""
    await require_auth(request, authorization)
    
    result = await db.gallery_photos.delete_one({"id": photo_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Photo not found")
    return {"message": "Photo deleted"}

# ==================== CONTACT ====================

@api_router.post("/contact", response_model=ContactMessage)
async def send_contact_message(message: ContactMessageCreate):
    """Submit contact form"""
    msg_obj = ContactMessage(**message.model_dump())
    doc = msg_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return msg_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages(request: Request, authorization: Optional[str] = Header(None)):
    """Get all contact messages (admin only)"""
    await require_auth(request, authorization)
    
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for msg in messages:
        if isinstance(msg['created_at'], str):
            msg['created_at'] = datetime.fromisoformat(msg['created_at'])
    return messages

# ==================== BASIC ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "Heavenly Nature Ministry API"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
