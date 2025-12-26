import { useState } from 'react';
import axios from 'axios';
import { Send, Heart, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Prayer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    prayer_type: 'general'
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/prayer-requests`, formData);
      toast.success('Prayer request submitted successfully!');
      setSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
          prayer_type: 'general'
        });
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Prayer request error:', error);
      toast.error('Failed to submit prayer request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4" data-testid="prayer-success">
        <div className="max-w-2xl w-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-12 text-center border border-blue-500/20 shadow-2xl">
          <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <CheckCircle className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Prayer Request Received</h2>
          <p className="text-gray-300 text-lg mb-6">
            We will be praying for you. God hears your prayers and cares deeply about you.
          </p>
          <div className="bg-blue-900/20 rounded-lg p-4 border border-blue-500/30">
            <p className="text-blue-300 italic">
              "The prayer of a righteous person is powerful and effective." - James 5:16
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-testid="prayer-header">
          <div className="inline-flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-full mb-4">
            <Heart className="w-5 h-5" />
            <span className="font-semibold">PRAYER REQUEST</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            We're <span className="text-blue-500">Praying</span> for You
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Share your prayer needs with us. Our prayer team is committed to lifting you up in prayer.
          </p>
        </div>

        {/* Prayer Form */}
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-blue-500/20" data-testid="prayer-form">
          <div className="space-y-6">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-white text-lg mb-2 block">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-gray-700 border-gray-600 text-white h-12"
                required
                data-testid="prayer-name-input"
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-white text-lg mb-2 block">
                Email (Optional)
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-gray-700 border-gray-600 text-white h-12"
                data-testid="prayer-email-input"
              />
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="text-white text-lg mb-2 block">
                Phone (Optional)
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+211 XXX XXX XXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-gray-700 border-gray-600 text-white h-12"
                data-testid="prayer-phone-input"
              />
            </div>

            {/* Prayer Type */}
            <div>
              <Label htmlFor="prayer-type" className="text-white text-lg mb-2 block">
                Prayer Type
              </Label>
              <Select
                value={formData.prayer_type}
                onValueChange={(value) => setFormData({ ...formData, prayer_type: value })}
              >
                <SelectTrigger className="bg-gray-700 border-gray-600 text-white h-12" data-testid="prayer-type-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600 text-white">
                  <SelectItem value="general">General Prayer</SelectItem>
                  <SelectItem value="healing">Healing</SelectItem>
                  <SelectItem value="guidance">Guidance</SelectItem>
                  <SelectItem value="thanksgiving">Thanksgiving</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="text-white text-lg mb-2 block">
                Prayer Request <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="message"
                placeholder="Share your prayer need..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-gray-700 border-gray-600 text-white min-h-[150px]"
                required
                data-testid="prayer-message-input"
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full mt-8 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-lg h-14 rounded-lg shadow-lg shadow-blue-500/30"
            data-testid="prayer-submit-button"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Submit Prayer Request
              </>
            )}
          </Button>

          <p className="text-gray-400 text-sm text-center mt-4">
            Your request will be kept confidential
          </p>
        </form>

        {/* Info Boxes */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <Heart className="w-8 h-8 text-blue-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Confidential</h3>
            <p className="text-gray-400 text-sm">All requests are kept private</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <Heart className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Dedicated Team</h3>
            <p className="text-gray-400 text-sm">Our team prays daily</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">God Listens</h3>
            <p className="text-gray-400 text-sm">He hears every prayer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prayer;