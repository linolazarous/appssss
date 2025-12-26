import { useState } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Send, Facebook, Youtube, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success('Message sent successfully!');
      setSubmitted(true);
      
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', message: '' });
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-testid="contact-header">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-amber-500">Touch</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We'd love to hear from you! Reach out with any questions or prayer requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-gray-800 p-6 rounded-lg" data-testid="address-info">
                <div className="bg-amber-500 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">Address</h3>
                  <p className="text-gray-400">
                    Gudele 2, Joppa Block 3<br />
                    Near Oasis Water Company<br />
                    Juba, South Sudan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-800 p-6 rounded-lg" data-testid="phone-info">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">Phone</h3>
                  <p className="text-gray-400">+211 926 006 202</p>
                  <p className="text-gray-400">+211 986 602 002</p>
                  <p className="text-gray-500 text-sm mt-2">WhatsApp available on both numbers</p>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg" data-testid="social-info">
                <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/share/162s1dbmrV/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 p-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="w-6 h-6 text-white" />
                  </a>
                  <a
                    href="https://youtube.com/@heavenlynatureministryinc?si=DnLER9PU8psAIgQ7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-600 p-4 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Youtube className="w-6 h-6 text-white" />
                  </a>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg" data-testid="hours-info">
                <h3 className="text-white font-semibold text-lg mb-3">Service Times</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400">
                    <span>Sunday Service</span>
                    <span className="text-amber-500 font-semibold">10:00 AM</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Wednesday Prayer</span>
                    <span className="text-blue-500 font-semibold">6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
            
            {submitted ? (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-12 text-center border border-green-500/20" data-testid="contact-success">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-amber-500/20" data-testid="contact-form">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="contact-name" className="text-white mb-2 block">
                      Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white h-12"
                      required
                      data-testid="contact-name-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contact-email" className="text-white mb-2 block">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white h-12"
                      required
                      data-testid="contact-email-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contact-phone" className="text-white mb-2 block">
                      Phone (Optional)
                    </Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="+211 XXX XXX XXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white h-12"
                      data-testid="contact-phone-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contact-message" className="text-white mb-2 block">
                      Message <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white min-h-[150px]"
                      required
                      data-testid="contact-message-input"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-8 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-gray-900 font-bold text-lg h-14 rounded-lg"
                  data-testid="contact-submit-button"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Find Us</h2>
          <div className="bg-gray-800 rounded-2xl overflow-hidden h-96" data-testid="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.3901543668947!2d31.571426!3d4.836548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNTAnMTEuNiJOIDMxwrAzNCcxNy4xIkU!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Heavenly Nature Ministry Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;