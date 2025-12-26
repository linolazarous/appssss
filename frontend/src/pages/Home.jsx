import { Link } from 'react-router-dom';
import { Church, Heart, Users, Calendar, Play, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4 overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNDUsIDE1OCwgMTEsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_8026977c-6614-4183-a764-0b90b0e21c15/artifacts/i473pwnt_logo-bg.png" 
              alt="Heavenly Nature Ministry Logo" 
              className="w-48 h-48 mx-auto mb-6 animate-fade-in"
              data-testid="hero-logo"
            />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-amber-500 via-amber-400 to-blue-500 bg-clip-text text-transparent">
              HEAVENLY NATURE MINISTRY
            </h1>
            <p className="text-2xl md:text-3xl text-amber-400 font-semibold mb-6">
              We are One - John 17:22
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join us in worship, prayer, and fellowship as we grow together in faith and love.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/livestream"
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                data-testid="watch-live-button"
              >
                <Play className="w-6 h-6" />
                Watch Live
              </Link>
              <Link
                to="/donate"
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                data-testid="donate-button"
              >
                <Heart className="w-6 h-6" />
                Support Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="py-16 px-4 bg-gray-800" data-testid="service-times-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Join Us for <span className="text-amber-500">Worship</span>
            </h2>
            <p className="text-gray-400 text-lg">Everyone is welcome!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-amber-500/20 hover:border-amber-500/50 transition-all shadow-xl" data-testid="sunday-service">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-amber-500 p-4 rounded-full">
                  <Church className="w-8 h-8 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Sunday Service</h3>
                  <p className="text-gray-400">Main Worship</p>
                </div>
              </div>
              <p className="text-3xl font-bold text-amber-500">10:00 AM</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all shadow-xl" data-testid="wednesday-service">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-500 p-4 rounded-full">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Wednesday Prayer</h3>
                  <p className="text-gray-400">Bible Study & Prayer</p>
                </div>
              </div>
              <p className="text-3xl font-bold text-blue-500">6:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 px-4 bg-gray-900" data-testid="quick-actions-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              to="/prayer"
              className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl hover:scale-105 transition-transform shadow-xl group"
              data-testid="prayer-request-card"
            >
              <Heart className="w-12 h-12 text-white mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-2">Prayer Request</h3>
              <p className="text-blue-100">Submit your prayer needs and let us pray for you.</p>
            </Link>
            
            <Link
              to="/events"
              className="bg-gradient-to-br from-amber-600 to-amber-700 p-8 rounded-2xl hover:scale-105 transition-transform shadow-xl group"
              data-testid="upcoming-events-card"
            >
              <Calendar className="w-12 h-12 text-white mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-2">Upcoming Events</h3>
              <p className="text-amber-100">See what's happening in our ministry community.</p>
            </Link>
            
            <Link
              to="/about"
              className="bg-gradient-to-br from-red-600 to-red-700 p-8 rounded-2xl hover:scale-105 transition-transform shadow-xl group"
              data-testid="about-us-card"
            >
              <Users className="w-12 h-12 text-white mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-2">About Us</h3>
              <p className="text-red-100">Learn more about our mission and vision.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-800 to-gray-900" data-testid="mission-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Our <span className="text-amber-500">Mission</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            To spread the love of God, unite believers in faith, and create a community where everyone feels welcomed and valued. We believe in the power of prayer, the importance of fellowship, and the transformative nature of God's word.
          </p>
          <div className="bg-gray-900/50 p-6 rounded-xl border border-amber-500/30">
            <p className="text-2xl font-semibold text-amber-400 italic">
              "That they may be one, as we are one" - John 17:22
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;