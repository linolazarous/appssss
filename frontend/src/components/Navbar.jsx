import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { path: '/', label: 'Home' },
    { path: '/livestream', label: 'Live Stream' },
    { path: '/events', label: 'Events' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_8026977c-6614-4183-a764-0b90b0e21c15/artifacts/i473pwnt_logo-bg.png" 
              alt="Heavenly Nature Ministry" 
              className="h-16 w-16 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-amber-500">HEAVENLY NATURE MINISTRY</h1>
              <p className="text-sm text-gray-400">We are One</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-gray-300 hover:text-amber-500 transition-colors font-medium ${
                  location.pathname === link.path ? 'text-amber-500' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/donate"
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-amber-500/50 transition-all"
              data-testid="nav-donate-button"
            >
              Donate
            </Link>
            <Link
              to="/prayer"
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              data-testid="nav-prayer-button"
            >
              Prayer
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white"
            data-testid="mobile-menu-button"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4" data-testid="mobile-menu">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-2 text-gray-300 hover:text-amber-500 transition-colors ${
                  location.pathname === link.path ? 'text-amber-500' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="block mt-2 bg-gradient-to-r from-amber-500 to-amber-600 text-gray-900 px-4 py-2 rounded-lg font-semibold text-center"
            >
              Donate
            </Link>
            <Link
              to="/prayer"
              onClick={() => setIsOpen(false)}
              className="block mt-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-center"
            >
              Prayer Request
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;