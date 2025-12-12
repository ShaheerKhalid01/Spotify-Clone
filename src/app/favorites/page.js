'use client';
import { useEffect, useState } from 'react';
import { FaPlay, FaHeart } from 'react-icons/fa';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('favoriteNaats') || '[]');
    setFavorites(savedFavorites);
  }, []);

  const handlePlayTrack = (track) => {
    const playEvent = new CustomEvent('playTrack', { 
      detail: { 
        track,
        trackList: favorites
      } 
    });
    window.dispatchEvent(playEvent);
  };

  const removeFavorite = (trackId, e) => {
    e.stopPropagation();
    const updatedFavorites = favorites.filter(fav => fav.id !== trackId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favoriteNaats', JSON.stringify(updatedFavorites));
  };

  return (
    <div className="pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Your Favorites</h1>
        
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {favorites.map((track) => (
              <div 
                key={track.id}
                className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer group relative"
                onClick={() => handlePlayTrack(track)}
              >
                <div className="relative mb-4">
                  <div className="w-full aspect-square bg-gradient-to-br from-purple-900 to-blue-900 rounded-lg overflow-hidden">
                    <img 
                      src={track.cover} 
                      alt={track.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMzAwIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzFGMjEzNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5Q0EzQTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiPk5hYXQgQ292ZXI8L3RleHQ+PC9zdmc+";
                      }}
                    />
                  </div>
                  <button 
                    className="absolute bottom-2 right-2 bg-green-500 text-black rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayTrack(track);
                    }}
                  >
                    <FaPlay className="w-3 h-3" />
                  </button>
                  <button
                    className="absolute top-2 right-2 bg-black bg-opacity-60 text-red-500 rounded-full p-2"
                    onClick={(e) => removeFavorite(track.id, e)}
                    aria-label="Remove from favorites"
                  >
                    <FaHeart />
                  </button>
                </div>
                <h3 className="font-medium text-white truncate">{track.title}</h3>
                <p className="text-sm text-gray-400 truncate">{track.artist}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">❤️</div>
            <h2 className="text-xl font-semibold text-white mb-2">No favorites yet</h2>
            <p className="text-gray-400">Add some naats to your favorites and they'll appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}
