import { Link } from 'react-router-dom';
import { Facebook, Youtube, Phone, MapPin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-amber-500 font-bold text-lg mb-4">Heavenly Nature Ministry</h3>
            <p className="text-gray-400 text-sm mb-4">
              We are One - John 17:22
            </p>
            <p className="text-gray-400 text-sm">
              A community dedicated to spreading God's love and bringing people together in faith.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/livestream" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  Live Stream
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-amber-500 transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-gray-500 hover:text-amber-500 transition-colors text-sm">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 mt-0.5 text-amber-500 flex-shrink-0" />
                <span>Gudele 2, Joppa Block 3,<br />Near Oasis Water Company,<br />Juba, South Sudan</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-amber-500" />
                <span>+211 926 006 202</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-amber-500" />
                <span>+211 986 602 002</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/162s1dbmrV/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 p-3 rounded-lg hover:bg-blue-700 transition-colors"
                data-testid="facebook-link"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://youtube.com/@heavenlynatureministryinc?si=DnLER9PU8psAIgQ7"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors"
                data-testid="youtube-link"
              >
                <Youtube className="w-5 h-5 text-white" />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="text-white font-semibold text-sm mb-2">Service Times</h4>
              <p className="text-gray-400 text-sm">Sunday: 10:00 AM</p>
              <p className="text-gray-400 text-sm">Wednesday: 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Heavenly Nature Ministry. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            "That they may be one, as we are one" - John 17:22
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;