import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { 
  Heart, Calendar, Image, MessageSquare, DollarSign, LogOut, 
  Loader2, Plus, Trash2, Check, X, User 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(location.state?.user || null);
  const [activeTab, setActiveTab] = useState('prayers');
  const [loading, setLoading] = useState(true);

  // Data states
  const [prayers, setPrayers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [contacts, setContacts] = useState([]);

  // Form states for creating
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    image_url: ''
  });
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    image_url: '',
    description: '',
    category: 'ministry'
  });

  useEffect(() => {
    if (!user) {
      fetchUser();
    } else {
      fetchAllData();
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`${API}/auth/me`, {
        withCredentials: true
      });
      setUser(response.data);
      fetchAllData();
    } catch (error) {
      console.error('Auth error:', error);
      navigate('/admin/login');
    }
  };

  const fetchAllData = async () => {
    try {
      const [prayersRes, donationsRes, eventsRes, galleryRes, contactsRes] = await Promise.all([
        axios.get(`${API}/prayer-requests`, { withCredentials: true }),
        axios.get(`${API}/donations`, { withCredentials: true }),
        axios.get(`${API}/events`),
        axios.get(`${API}/gallery`),
        axios.get(`${API}/contact`, { withCredentials: true })
      ]);

      setPrayers(prayersRes.data);
      setDonations(donationsRes.data);
      setEvents(eventsRes.data);
      setGallery(galleryRes.data);
      setContacts(contactsRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API}/auth/logout`, {}, { withCredentials: true });
      toast.success('Logged out successfully');
      navigate('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updatePrayerStatus = async (prayerId, status) => {
    try {
      await axios.patch(
        `${API}/prayer-requests/${prayerId}/status`,
        null,
        {
          params: { status },
          withCredentials: true
        }
      );
      toast.success('Prayer status updated');
      fetchAllData();
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to update status');
    }
  };

  const createEvent = async () => {
    if (!newEvent.title || !newEvent.date || !newEvent.time) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      await axios.post(`${API}/events`, newEvent, { withCredentials: true });
      toast.success('Event created successfully');
      setNewEvent({ title: '', description: '', date: '', time: '', location: '', image_url: '' });
      fetchAllData();
    } catch (error) {
      console.error('Create event error:', error);
      toast.error('Failed to create event');
    }
  };

  const deleteEvent = async (eventId) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      await axios.delete(`${API}/events/${eventId}`, { withCredentials: true });
      toast.success('Event deleted');
      fetchAllData();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete event');
    }
  };

  const addPhoto = async () => {
    if (!newPhoto.title || !newPhoto.image_url) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      await axios.post(`${API}/gallery`, newPhoto, { withCredentials: true });
      toast.success('Photo added successfully');
      setNewPhoto({ title: '', image_url: '', description: '', category: 'ministry' });
      fetchAllData();
    } catch (error) {
      console.error('Add photo error:', error);
      toast.error('Failed to add photo');
    }
  };

  const deletePhoto = async (photoId) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    try {
      await axios.delete(`${API}/gallery/${photoId}`, { withCredentials: true });
      toast.success('Photo deleted');
      fetchAllData();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete photo');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
      </div>
    );
  }

  const totalDonations = donations
    .filter(d => d.payment_status === 'paid')
    .reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10" data-testid="admin-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-gray-400 text-sm">Heavenly Nature Ministry</p>
            </div>
            <div className="flex items-center gap-4">
              {user && (
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-300">{user.name}</span>
                </div>
              )}
              <Button
                onClick={handleLogout}
                variant="outline"
                className="bg-red-600 hover:bg-red-700 text-white border-none"
                data-testid="logout-button"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" data-testid="admin-stats">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6">
            <Heart className="w-8 h-8 text-white mb-2" />
            <h3 className="text-white text-lg font-semibold">Prayer Requests</h3>
            <p className="text-3xl font-bold text-white">{prayers.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-6">
            <DollarSign className="w-8 h-8 text-white mb-2" />
            <h3 className="text-white text-lg font-semibold">Total Donations</h3>
            <p className="text-3xl font-bold text-white">${totalDonations.toFixed(2)}</p>
          </div>
          <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg p-6">
            <Calendar className="w-8 h-8 text-white mb-2" />
            <h3 className="text-white text-lg font-semibold">Events</h3>
            <p className="text-3xl font-bold text-white">{events.length}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-6">
            <MessageSquare className="w-8 h-8 text-white mb-2" />
            <h3 className="text-white text-lg font-semibold">Contact Messages</h3>
            <p className="text-3xl font-bold text-white">{contacts.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-gray-800 mb-6" data-testid="admin-tabs">
            <TabsTrigger value="prayers" className="data-[state=active]:bg-blue-600">
              <Heart className="w-4 h-4 mr-2" />
              Prayers
            </TabsTrigger>
            <TabsTrigger value="donations" className="data-[state=active]:bg-green-600">
              <DollarSign className="w-4 h-4 mr-2" />
              Donations
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-amber-600">
              <Calendar className="w-4 h-4 mr-2" />
              Events
            </TabsTrigger>
            <TabsTrigger value="gallery" className="data-[state=active]:bg-purple-600">
              <Image className="w-4 h-4 mr-2" />
              Gallery
            </TabsTrigger>
            <TabsTrigger value="contacts" className="data-[state=active]:bg-red-600">
              <MessageSquare className="w-4 h-4 mr-2" />
              Contacts
            </TabsTrigger>
          </TabsList>

          {/* Prayer Requests Tab */}
          <TabsContent value="prayers" data-testid="prayers-tab">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Prayer Requests</h2>
              <div className="space-y-4">
                {prayers.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No prayer requests yet</p>
                ) : (
                  prayers.map((prayer) => (
                    <div key={prayer.id} className="bg-gray-900 rounded-lg p-4 border border-gray-700" data-testid={`prayer-${prayer.id}`}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-white font-semibold text-lg">{prayer.name}</h3>
                          <p className="text-gray-400 text-sm">
                            {prayer.email} {prayer.phone && `• ${prayer.phone}`}
                          </p>
                          <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded mt-1">
                            {prayer.prayer_type}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => updatePrayerStatus(prayer.id, 'prayed_for')}
                            className="bg-green-600 hover:bg-green-700"
                            disabled={prayer.status === 'prayed_for'}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-gray-300 mb-2">{prayer.message}</p>
                      <p className="text-gray-500 text-sm">
                        Status: <span className={`font-semibold ${
                          prayer.status === 'prayed_for' ? 'text-green-500' : 'text-yellow-500'
                        }`}>{prayer.status}</span>
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          {/* Donations Tab */}
          <TabsContent value="donations" data-testid="donations-tab">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Donations</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="pb-3 text-gray-400 font-semibold">Donor</th>
                      <th className="pb-3 text-gray-400 font-semibold">Amount</th>
                      <th className="pb-3 text-gray-400 font-semibold">Status</th>
                      <th className="pb-3 text-gray-400 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-gray-400">No donations yet</td>
                      </tr>
                    ) : (
                      donations.map((donation) => (
                        <tr key={donation.id} className="border-b border-gray-700" data-testid={`donation-${donation.id}`}>
                          <td className="py-3 text-white">
                            {donation.donor_name || 'Anonymous'}
                            {donation.email && <div className="text-gray-400 text-sm">{donation.email}</div>}
                          </td>
                          <td className="py-3 text-white font-semibold">
                            ${donation.amount.toFixed(2)} {donation.currency.toUpperCase()}
                          </td>
                          <td className="py-3">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                              donation.payment_status === 'paid' 
                                ? 'bg-green-600 text-white' 
                                : 'bg-yellow-600 text-white'
                            }`}>
                              {donation.payment_status}
                            </span>
                          </td>
                          <td className="py-3 text-gray-400">
                            {new Date(donation.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" data-testid="events-tab">
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Events</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-amber-600 hover:bg-amber-700" data-testid="add-event-button">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Event
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-900 text-white">
                    <DialogHeader>
                      <DialogTitle>Create New Event</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Title *</Label>
                        <Input
                          value={newEvent.title}
                          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={newEvent.description}
                          onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Date *</Label>
                          <Input
                            type="date"
                            value={newEvent.date}
                            onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                            className="bg-gray-800 border-gray-700 text-white"
                          />
                        </div>
                        <div>
                          <Label>Time *</Label>
                          <Input
                            type="time"
                            value={newEvent.time}
                            onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                            className="bg-gray-800 border-gray-700 text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Location</Label>
                        <Input
                          value={newEvent.location}
                          onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label>Image URL (optional)</Label>
                        <Input
                          value={newEvent.image_url}
                          onChange={(e) => setNewEvent({ ...newEvent, image_url: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <Button onClick={createEvent} className="w-full bg-amber-600 hover:bg-amber-700">
                        Create Event
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="space-y-4">
                {events.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No events yet</p>
                ) : (
                  events.map((event) => (
                    <div key={event.id} className="bg-gray-900 rounded-lg p-4 border border-gray-700 flex justify-between items-start" data-testid={`event-${event.id}`}>
                      <div>
                        <h3 className="text-white font-semibold text-lg">{event.title}</h3>
                        <p className="text-gray-400 mb-2">{event.description}</p>
                        <p className="text-amber-500 font-semibold">{event.date} at {event.time}</p>
                        <p className="text-gray-500">{event.location}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteEvent(event.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" data-testid="gallery-tab">
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Gallery</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-purple-600 hover:bg-purple-700" data-testid="add-photo-button">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Photo
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-900 text-white">
                    <DialogHeader>
                      <DialogTitle>Add New Photo</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Title *</Label>
                        <Input
                          value={newPhoto.title}
                          onChange={(e) => setNewPhoto({ ...newPhoto, title: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label>Image URL *</Label>
                        <Input
                          value={newPhoto.image_url}
                          onChange={(e) => setNewPhoto({ ...newPhoto, image_url: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={newPhoto.description}
                          onChange={(e) => setNewPhoto({ ...newPhoto, description: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label>Category</Label>
                        <Select
                          value={newPhoto.category}
                          onValueChange={(value) => setNewPhoto({ ...newPhoto, category: value })}
                        >
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700 text-white">
                            <SelectItem value="ministry">Ministry</SelectItem>
                            <SelectItem value="worship">Worship</SelectItem>
                            <SelectItem value="community">Community</SelectItem>
                            <SelectItem value="events">Events</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button onClick={addPhoto} className="w-full bg-purple-600 hover:bg-purple-700">
                        Add Photo
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.length === 0 ? (
                  <p className="col-span-full text-gray-400 text-center py-8">No photos yet</p>
                ) : (
                  gallery.map((photo) => (
                    <div key={photo.id} className="relative group" data-testid={`photo-${photo.id}`}>
                      <img
                        src={photo.image_url}
                        alt={photo.title}
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deletePhoto(photo.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts" data-testid="contacts-tab">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Messages</h2>
              <div className="space-y-4">
                {contacts.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No contact messages yet</p>
                ) : (
                  contacts.map((contact) => (
                    <div key={contact.id} className="bg-gray-900 rounded-lg p-4 border border-gray-700" data-testid={`contact-${contact.id}`}>
                      <div className="mb-3">
                        <h3 className="text-white font-semibold text-lg">{contact.name}</h3>
                        <p className="text-gray-400 text-sm">
                          {contact.email} {contact.phone && `• ${contact.phone}`}
                        </p>
                      </div>
                      <p className="text-gray-300 mb-2">{contact.message}</p>
                      <p className="text-gray-500 text-sm">
                        {new Date(contact.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
