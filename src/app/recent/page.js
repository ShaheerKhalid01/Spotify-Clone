'use client';
import { useState, useEffect } from 'react';
import { FaPlay, FaClock, FaTrash, FaMusic } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { trackMap } from '@/data/tracks';

export default function RecentPlaysPage() {
  const router = useRouter();
  const [recentPlays, setRecentPlays] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to format time since last played
  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    let interval = Math.floor(seconds / 31536000);
    if (interval >= 1) return `${interval} year${interval === 1 ? '' : 's'} ago`;
    
    interval = Math.floor(seconds / 2592000);
    if (interval >= 1) return `${interval} month${interval === 1 ? '' : 's'} ago`;
    
    interval = Math.floor(seconds / 86400);
    if (interval >= 1) return `${interval} day${interval === 1 ? '' : 's'} ago`;
    
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) return `${interval} hour${interval === 1 ? '' : 's'} ago`;
    
    interval = Math.floor(seconds / 60);
    if (interval >= 1) return `${interval} minute${interval === 1 ? '' : 's'} ago`;
    
    return 'Just now';
  };

  // Load recent plays from localStorage
  useEffect(() => {
    const loadRecentPlays = () => {
      try {
        const savedRecents = JSON.parse(localStorage.getItem('recentPlays') || '[]');
        // Filter out any invalid or missing tracks
        const validRecents = savedRecents.filter(item => 
          item && item.track && trackMap[item.track.id]
        );
        
        // Sort by most recent first
        validRecents.sort((a, b) => new Date(b.playedAt) - new Date(a.playedAt));
        
        setRecentPlays(validRecents);
      } catch (error) {
        console.error('Error loading recent plays:', error);
        setRecentPlays([]);
      } finally {
        setLoading(false);
      }
    };

    loadRecentPlays();
    
    // Listen for storage events to update when recent plays change from other tabs
    const handleStorageChange = () => loadRecentPlays();
    window.addEventListener('storage', handleStorageChange);
    
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Clear all recent plays
  const clearHistory = () => {
    if (confirm('Are you sure you want to clear your listening history? This cannot be undone.')) {
      localStorage.removeItem('recentPlays');
      setRecentPlays([]);
    }
  };

  // Remove a single track from history
  const removeFromHistory = (id, e) => {
    e.stopPropagation();
    const updatedRecents = recentPlays.filter(item => item.id !== id);
    setRecentPlays(updatedRecents);
    localStorage.setItem('recentPlays', JSON.stringify(updatedRecents));
  };

  // Play track
  const playTrack = (track) => {
    // Dispatch event to play the track in the player
    const event = new CustomEvent('playTrack', { detail: track });
    window.dispatchEvent(event);
    
    // Add to recent plays if not already there
    addToRecentPlays(track);
  };

  // Add track to recent plays
  const addToRecentPlays = (track) => {
    const existingIndex = recentPlays.findIndex(item => item.track.id === track.id);
    let updatedRecents;
    
    if (existingIndex >= 0) {
      // Update existing entry
      updatedRecents = [...recentPlays];
      updatedRecents[existingIndex] = {
        ...updatedRecents[existingIndex],
        playedAt: new Date().toISOString()
      };
    } else {
      // Add new entry
      updatedRecents = [
        {
          id: `rec-${Date.now()}`,
          track,
          playedAt: new Date().toISOString(),
          progress: 0
        },
        ...recentPlays
      ].slice(0, 50); // Keep only the 50 most recent
    }
    
    setRecentPlays(updatedRecents);
    localStorage.setItem('recentPlays', JSON.stringify(updatedRecents));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black p-4 sm:p-6 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-white">Recent Plays</h1>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-700 rounded"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-800 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Recently Played</h1>
            <p className="text-gray-400 text-sm mt-1">
              {recentPlays.length} {recentPlays.length === 1 ? 'track' : 'tracks'}
            </p>
          </div>
          
          {recentPlays.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-sm text-red-400 hover:text-red-300 flex items-center px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/70 rounded-full transition-colors"
            >
              <FaTrash className="mr-1.5" size={12} />
              Clear All
            </button>
          )}
        </div>
        
        {recentPlays.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-800 rounded-xl">
            <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <FaMusic className="text-gray-500 text-2xl" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">No recent plays</h2>
            <p className="text-gray-400 max-w-md mx-auto mb-6">
              Your recently played tracks will appear here. Start listening to some naats!
            </p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-full text-sm font-medium transition-colors"
            >
              Browse Naats
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {recentPlays.map((item) => (
              <div 
                key={item.id}
                className="group bg-gray-800/50 hover:bg-gray-700/70 rounded-lg p-3 sm:p-4 transition-colors cursor-pointer active:scale-[0.99]"
                onClick={() => playTrack(item.track)}
              >
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="relative flex-shrink-0">
                    <img 
                      src={item.track.cover} 
                      alt={item.track.title}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover"
                      onError={(e) => {
                        e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMzAwIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzFGMjEzNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5Q0EzQTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiPk5hYXQgQ292ZXI8L3RleHQ+PC9zdmc+";
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/50 rounded-lg transition-opacity">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <FaPlay className="text-black ml-0.5" size={12} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white truncate text-sm sm:text-base">{item.track.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 truncate">{item.track.shortName}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-0.5">
                      <FaClock className="mr-1.5" size={10} />
                      <span>{timeAgo(item.playedAt)}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500 hidden sm:inline-block">
                      {item.track.duration}
                    </span>
                    <button 
                      className="text-gray-500 hover:text-white p-1.5 -mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => removeFromHistory(item.id, e)}
                      title="Remove from history"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
