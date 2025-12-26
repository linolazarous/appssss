import { Heart, Users, Target, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16" data-testid="about-header">
          <img
            src="https://customer-assets.emergentagent.com/job_8026977c-6614-4183-a764-0b90b0e21c15/artifacts/i473pwnt_logo-bg.png"
            alt="Heavenly Nature Ministry Logo"
            className="w-32 h-32 mx-auto mb-6"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-amber-500">Our Ministry</span>
          </h1>
          <p className="text-2xl text-amber-400 font-semibold mb-4">We are One - John 17:22</p>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Heavenly Nature Ministry is a community of believers dedicated to spreading God's love,
            fostering unity, and serving our community in Juba, South Sudan.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl p-8 shadow-xl" data-testid="mission-section">
            <Target className="w-12 h-12 text-white mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-amber-50 text-lg leading-relaxed">
              To spread the love of Christ, unite believers in faith, and create a welcoming community
              where everyone can experience God's grace. We are committed to worship, fellowship,
              and serving those in need.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 shadow-xl" data-testid="vision-section">
            <Heart className="w-12 h-12 text-white mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-blue-50 text-lg leading-relaxed">
              To be a beacon of hope and light in South Sudan, transforming lives through the power
              of God's word, building a united community of believers, and impacting our nation
              for Christ.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="values-grid">
            <div className="bg-gray-800 p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <Heart className="w-10 h-10 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Love</h3>
              <p className="text-gray-400">Showing Christ's love to all people</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <Users className="w-10 h-10 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Unity</h3>
              <p className="text-gray-400">Building a united community of believers</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <BookOpen className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Truth</h3>
              <p className="text-gray-400">Teaching and living God's word faithfully</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <Target className="w-10 h-10 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Service</h3>
              <p className="text-gray-400">Serving our community with compassion</p>
            </div>
          </div>
        </div>

        {/* What We Do */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 md:p-12 mb-16 border border-amber-500/20" data-testid="activities-section">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-amber-500 mb-3">Worship Services</h3>
              <p className="text-gray-400 leading-relaxed">
                We gather for inspiring worship services every Sunday at 10:00 AM and Wednesday
                at 6:00 PM, featuring powerful preaching, praise, and prayer.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-500 mb-3">Prayer Ministry</h3>
              <p className="text-gray-400 leading-relaxed">
                Our dedicated prayer team intercedes for the needs of our members and community,
                believing in the power of united prayer.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-500 mb-3">Community Outreach</h3>
              <p className="text-gray-400 leading-relaxed">
                We serve our community through various outreach programs, helping those in need
                and sharing God's love through practical service.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-500 mb-3">Fellowship</h3>
              <p className="text-gray-400 leading-relaxed">
                Building strong relationships through regular fellowship events, small groups,
                and community gatherings that strengthen our bonds.
              </p>
            </div>
          </div>
        </div>

        {/* Scripture */}
        <div className="text-center bg-gradient-to-r from-amber-900/20 to-blue-900/20 rounded-2xl p-12 border border-amber-500/30" data-testid="scripture-section">
          <p className="text-2xl md:text-3xl font-semibold text-amber-400 italic mb-4">
            "That they may be one, as we are one"
          </p>
          <p className="text-xl text-gray-400">- John 17:22</p>
          <p className="text-gray-500 mt-6 max-w-3xl mx-auto">
            This verse embodies our core belief in unity. Just as the Father and Son are one,
            we strive to be united in love, purpose, and faith as a community of believers.
          </p>
        </div>

        {/* Location */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Visit Us</h2>
          <p className="text-gray-400 text-lg mb-2">
            Gudele 2, Joppa Block 3, Near Oasis Water Company
          </p>
          <p className="text-gray-400 text-lg mb-6">Juba, South Sudan</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+211926006202"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Call: +211 926 006 202
            </a>
            <a
              href="tel:+211986602002"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Call: +211 986 602 002
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;