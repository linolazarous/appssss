import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Heart, DollarSign, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Donate = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(false);

  const presetAmounts = [10, 25, 50, 100, 250, 500];

  // Check payment status if returning from Stripe
  useEffect(() => {
    if (sessionId && !checkingPayment) {
      checkPaymentStatus(sessionId);
    }
  }, [sessionId]);

  const checkPaymentStatus = async (sid, attempt = 0) => {
    if (attempt >= 5) {
      toast.error('Payment verification timeout. Please check your email.');
      return;
    }

    setCheckingPayment(true);

    try {
      const response = await axios.get(`${API}/donations/status/${sid}`);
      
      if (response.data.payment_status === 'paid') {
        toast.success('Thank you for your donation!');
        window.history.replaceState({}, '', '/donate');
        setCheckingPayment(false);
        return;
      }

      // Poll again after 2 seconds
      setTimeout(() => checkPaymentStatus(sid, attempt + 1), 2000);
    } catch (error) {
      console.error('Payment status check error:', error);
      setTimeout(() => checkPaymentStatus(sid, attempt + 1), 2000);
    }
  };

  const handleDonate = async () => {
    const amount = selectedAmount || parseFloat(customAmount);

    if (!amount || amount <= 0) {
      toast.error('Please enter a valid donation amount');
      return;
    }

    if (amount < 1) {
      toast.error('Minimum donation amount is $1.00');
      return;
    }

    setLoading(true);

    try {
      // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
      const hostUrl = window.location.origin;

      const response = await axios.post(`${API}/donations/create-checkout`, {
        donor_name: donorName || 'Anonymous',
        email: email || null,
        amount: parseFloat(amount.toFixed(2)),
        currency: 'usd',
        host_url: hostUrl
      });

      // Redirect to Stripe Checkout
      window.location.href = response.data.url;
    } catch (error) {
      console.error('Donation error:', error);
      toast.error('Failed to process donation. Please try again.');
      setLoading(false);
    }
  };

  if (checkingPayment) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center" data-testid="checking-payment">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-amber-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Verifying your donation...</p>
          <p className="text-gray-400 text-sm mt-2">Please wait</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-testid="donate-header">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-gray-900 px-6 py-2 rounded-full mb-4">
            <Heart className="w-5 h-5" />
            <span className="font-semibold">SUPPORT OUR MINISTRY</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Make a <span className="text-amber-500">Difference</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Your generous donation helps us spread God's love, support our community, and continue our ministry work.
          </p>
        </div>

        {/* Donation Form */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-amber-500/20" data-testid="donation-form">
          {/* Preset Amounts */}
          <div className="mb-8">
            <Label className="text-white text-lg mb-4 block">Select Amount</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {presetAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                  className={`p-4 rounded-lg font-bold text-lg transition-all ${
                    selectedAmount === amount
                      ? 'bg-amber-500 text-gray-900 scale-105 shadow-lg shadow-amber-500/50'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                  data-testid={`amount-${amount}`}
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div className="mb-8">
            <Label htmlFor="custom-amount" className="text-white text-lg mb-2 block">
              Or Enter Custom Amount
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                id="custom-amount"
                type="number"
                step="0.01"
                min="1"
                placeholder="Enter amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(null);
                }}
                className="pl-10 bg-gray-700 border-gray-600 text-white text-lg h-14"
                data-testid="custom-amount-input"
              />
            </div>
          </div>

          {/* Donor Info */}
          <div className="space-y-4 mb-8">
            <div>
              <Label htmlFor="donor-name" className="text-white mb-2 block">
                Name (Optional)
              </Label>
              <Input
                id="donor-name"
                type="text"
                placeholder="Your name"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                data-testid="donor-name-input"
              />
            </div>
            <div>
              <Label htmlFor="donor-email" className="text-white mb-2 block">
                Email (Optional - for receipt)
              </Label>
              <Input
                id="donor-email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                data-testid="donor-email-input"
              />
            </div>
          </div>

          {/* Donate Button */}
          <Button
            onClick={handleDonate}
            disabled={loading || (!selectedAmount && !customAmount)}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-gray-900 font-bold text-lg h-14 rounded-lg shadow-lg shadow-amber-500/30"
            data-testid="donate-submit-button"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Heart className="w-5 h-5 mr-2" />
                Donate {selectedAmount || customAmount ? `$${selectedAmount || customAmount}` : ''}
              </>
            )}
          </Button>

          <p className="text-gray-400 text-sm text-center mt-4">
            Secure payment powered by Stripe
          </p>
        </div>

        {/* Impact Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-amber-500 mb-2">100%</div>
            <p className="text-gray-400">Goes to ministry work</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-blue-500 mb-2">24/7</div>
            <p className="text-gray-400">Support & Prayer</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-red-500 mb-2">∞</div>
            <p className="text-gray-400">Eternal Impact</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;