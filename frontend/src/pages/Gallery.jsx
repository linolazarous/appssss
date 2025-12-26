import { useState, useEffect } from 'react';
import axios from 'axios';
import { Image as ImageIcon, Loader2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const response = await axios.get(`${API}/gallery`);
      setPhotos(response.data);
    } catch (error) {
      console.error('Failed to fetch photos:', error);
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
        <div className="text-center mb-12" data-testid="gallery-header">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-gray-900 px-6 py-2 rounded-full mb-4">
            <ImageIcon className="w-5 h-5" />
            <span className="font-semibold">PHOTO GALLERY</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-amber-500">Ministry</span> in Action
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Witness the moments of worship, fellowship, and community outreach.
          </p>
        </div>

        {/* Gallery Grid */}
        {photos.length === 0 ? (
          <div className="text-center py-20" data-testid="no-photos">
            <ImageIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Photo gallery coming soon!</p>
            <p className="text-gray-500 text-sm mt-2">We're adding photos of our ministry activities.</p>
          </div>
        ) : (
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" 
            data-testid="gallery-grid"
          >
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer bg-gray-800 hover:scale-105 transition-transform duration-300"
                onClick={() => setSelectedPhoto(photo)}
                data-testid={`photo-${photo.id}`}
              >
                <img
                  src={photo.image_url}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold">{photo.title}</h3>
                    {photo.description && (
                      <p className="text-gray-300 text-sm line-clamp-2">{photo.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal for full image */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
            data-testid="photo-modal"
          >
            <div className="max-w-4xl max-h-full">
              <img
                src={selectedPhoto.image_url}
                alt={selectedPhoto.title}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <h3 className="text-white text-xl font-semibold">{selectedPhoto.title}</h3>
                {selectedPhoto.description && (
                  <p className="text-gray-400 mt-2">{selectedPhoto.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
