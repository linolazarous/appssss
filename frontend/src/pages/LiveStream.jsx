import { useState } from 'react';
import { Tv, Facebook, Youtube } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const LiveStream = () => {
  const [activeTab, setActiveTab] = useState('youtube');

  // YouTube channel URL
  const youtubeChannelUrl = 'https://www.youtube.com/@heavenlynatureministryinc/streams';
  const youtubeEmbedUrl = 'https://www.youtube.com/embed/live_stream?channel=UCYourChannelID';
  
  // Facebook page URL
  const facebookPageUrl = 'https://www.facebook.com/share/162s1dbmrV/';

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-testid="livestream-header">
          <div className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded-full mb-4 animate-pulse">
            <Tv className="w-5 h-5" />
            <span className="font-semibold">LIVE STREAMING</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Watch Our <span className="text-amber-500">Services Live</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Join us for worship from anywhere in the world
          </p>
        </div>

        {/* Platform Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 bg-gray-800" data-testid="platform-tabs">
            <TabsTrigger 
              value="youtube" 
              className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
              data-testid="youtube-tab"
            >
              <Youtube className="w-5 h-5 mr-2" />
              YouTube
            </TabsTrigger>
            <TabsTrigger 
              value="facebook" 
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              data-testid="facebook-tab"
            >
              <Facebook className="w-5 h-5 mr-2" />
              Facebook
            </TabsTrigger>
          </TabsList>

          {/* YouTube Content */}
          <TabsContent value="youtube" data-testid="youtube-content">
            <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                {/* YouTube Embed - Using channel live stream */}
                <iframe
                  src="https://www.youtube.com/embed/live_stream?channel=UCjGm-xPUumvYCBd5rM5Z1aQ"
                  title="YouTube Live Stream"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  data-testid="youtube-iframe"
                ></iframe>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Live on YouTube</h3>
                  <p className="text-gray-400 text-sm">Subscribe to never miss a service</p>
                </div>
                <a
                  href={youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
                  data-testid="youtube-channel-link"
                >
                  <Youtube className="w-5 h-5" />
                  Visit Channel
                </a>
              </div>
            </div>
          </TabsContent>

          {/* Facebook Content */}
          <TabsContent value="facebook" data-testid="facebook-content">
            <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                {/* Facebook Live Embed */}
                <iframe
                  src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fshare%2F162s1dbmrV%2F&show_text=false&width=560"
                  title="Facebook Live Stream"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  data-testid="facebook-iframe"
                ></iframe>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Live on Facebook</h3>
                  <p className="text-gray-400 text-sm">Follow us for updates and live streams</p>
                </div>
                <a
                  href={facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
                  data-testid="facebook-page-link"
                >
                  <Facebook className="w-5 h-5" />
                  Visit Page
                </a>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Service Schedule */}
        <div className="mt-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-amber-500/20" data-testid="schedule-info">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Live Stream Schedule
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900/50 p-6 rounded-lg">
              <h3 className="text-amber-500 font-bold text-xl mb-2">Sunday Service</h3>
              <p className="text-gray-300 text-lg">10:00 AM (East Africa Time)</p>
              <p className="text-gray-400 text-sm mt-2">Main worship service with live streaming on both platforms</p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-lg">
              <h3 className="text-blue-500 font-bold text-xl mb-2">Wednesday Prayer</h3>
              <p className="text-gray-300 text-lg">6:00 PM (East Africa Time)</p>
              <p className="text-gray-400 text-sm mt-2">Midweek prayer and Bible study session</p>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 text-center">
          <p className="text-gray-300">
            <span className="text-blue-400 font-semibold">Note:</span> If no live stream is currently active, 
            you can watch our previous services and sermons on our channels.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LiveStream;