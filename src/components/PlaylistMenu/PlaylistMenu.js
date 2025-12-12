'use client';
import { useState } from 'react';
import { usePlaylists } from '@/context/PlaylistContext';

export default function PlaylistMenu({ track, onClose }) {
  const { playlists, addToPlaylist, createPlaylist } = usePlaylists();
  const [newPlaylistName, setNewPlaylistName] = useState('');

  const handleAddToPlaylist = (playlistName) => {
    addToPlaylist(playlistName, track);
    onClose();
  };

  const handleCreatePlaylist = (e) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName);
      setNewPlaylistName('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div 
        className="bg-gray-800 rounded-lg p-6 w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold mb-4">Add to Playlist</h3>
        
        <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
          {playlists.map(playlist => (
            <button
              key={playlist.name}
              onClick={() => handleAddToPlaylist(playlist.name)}
              className="w-full text-left p-2 hover:bg-gray-700 rounded"
            >
              {playlist.name} ({playlist.tracks.length} tracks)
            </button>
          ))}
        </div>

        <form onSubmit={handleCreatePlaylist} className="mt-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="New playlist name"
              className="flex-1 bg-gray-700 text-white px-3 py-2 rounded"
              required
            />
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Create
            </button>
          </div>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}