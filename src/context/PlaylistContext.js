'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const PlaylistContext = createContext();

export function PlaylistProvider({ children }) {
  const [playlists, setPlaylists] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('playlists');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem('playlists', JSON.stringify(playlists));
    }
  }, [playlists]);

  const addPlaylist = (playlist) => {
    setPlaylists(prev => [...prev, { ...playlist, id: Date.now().toString() }]);
  };

  const removePlaylist = (playlistId) => {
    setPlaylists(prev => prev.filter(p => p.id !== playlistId));
  };

  const addToPlaylist = (playlistId, track) => {
    setPlaylists(prev => 
      prev.map(playlist => 
        playlist.id === playlistId
          ? { 
              ...playlist, 
              tracks: [...(playlist.tracks || []), track].filter((v, i, a) => 
                a.findIndex(t => t.id === v.id) === i
              ) 
            }
          : playlist
      )
    );
  };

  const removeFromPlaylist = (playlistId, trackId) => {
    setPlaylists(prev => 
      prev.map(playlist => 
        playlist.id === playlistId
          ? { 
              ...playlist, 
              tracks: playlist.tracks.filter(t => t.id !== trackId) 
            }
          : playlist
      )
    );
  };

  return (
    <PlaylistContext.Provider 
      value={{ 
        playlists, 
        addPlaylist, 
        removePlaylist, 
        addToPlaylist, 
        removeFromPlaylist 
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export const usePlaylists = () => {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error('usePlaylists must be used within a PlaylistProvider');
  }
  return context;
};