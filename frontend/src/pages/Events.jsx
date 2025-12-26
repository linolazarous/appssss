import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Clock, MapPin, Loader2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API}/events`);
      setEvents(response.data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-testid="events-header">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-gray-900 px-6 py-2 rounded-full mb-4">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">UPCOMING EVENTS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join Our <span className="text-amber-500">Events</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Stay connected with our community through various ministry activities and special services.
          </p>
        </div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <div className="text-center py-20" data-testid="no-events">
            <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No upcoming events at the moment.</p>
            <p className="text-gray-500 text-sm mt-2">Check back soon for updates!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="events-grid">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-amber-500/20 hover:border-amber-500/50 transition-all shadow-xl hover:scale-105 transform duration-300"
                data-testid={`event-${event.id}`}
              >
                {event.image_url && (
                  <img
                    src={event.image_url}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{event.title}</h3>
                  <p className="text-gray-400 mb-4 line-clamp-3">{event.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-amber-500">
                      <Calendar className="w-5 h-5" />
                      <span className="font-semibold">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-blue-500">
                      <Clock className="w-5 h-5" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-5 h-5" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Regular Schedule */}
        <div className="mt-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-blue-500/20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Regular Schedule</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900/50 p-6 rounded-lg">
              <h3 className="text-amber-500 font-bold text-xl mb-2">Sunday Service</h3>
              <p className="text-gray-300 text-lg mb-2">10:00 AM</p>
              <p className="text-gray-400">Main worship service with praise, preaching, and fellowship</p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-lg">
              <h3 className="text-blue-500 font-bold text-xl mb-2">Wednesday Prayer</h3>
              <p className="text-gray-300 text-lg mb-2">6:00 PM</p>
              <p className="text-gray-400">Midweek Bible study and prayer meeting</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
