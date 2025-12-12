'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePlaylists } from '@/context/PlaylistContext';

export default function CreatePlaylistModal({ isOpen, onClose }) {
  const [playlistName, setPlaylistName] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addPlaylist } = usePlaylists();
  const router = useRouter();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playlistName.trim()) return;

    setIsSubmitting(true);
    
    // Create a new playlist
    const newPlaylist = {
      name: playlistName,
      description: description || `A new playlist by you`,
      isPrivate,
      tracks: [],
      createdAt: new Date().toISOString(),
    };

    addPlaylist(newPlaylist);
    
    // Reset form
    setPlaylistName('');
    setDescription('');
    setIsPrivate(false);
    setIsSubmitting(false);
    
    // Close the modal
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div className="fixed inset-0 transition-opacity" onClick={onClose}>
          <div className="absolute inset-0 bg-black bg-opacity-75"></div>
        </div>

        {/* Modal panel */}
        <div 
          className="inline-block align-bottom bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 py-5 sm:p-6">
            <h3 className="text-2xl font-bold text-white mb-6">Create New Playlist</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="playlistName" className="block text-sm font-medium text-gray-300 mb-1">
                  Playlist Name
                </label>
                <input
                  type="text"
                  id="playlistName"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="My Awesome Playlist"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="What's your playlist about?"
                ></textarea>
              </div>
              
              <div className="flex items-center mb-6">
                <div className="flex items-center h-5">
                  <input
                    id="private"
                    type="checkbox"
                    checked={isPrivate}
                    onChange={(e) => setIsPrivate(e.target.checked)}
                    className="h-4 w-4 text-green-500 focus:ring-green-500 border-gray-600 rounded"
                  />
                </div>
                <label htmlFor="private" className="ml-2 block text-sm text-gray-300">
                  Make private
                </label>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!playlistName.trim() || isSubmitting}
                  className={`px-6 py-2 bg-green-500 text-white text-sm font-medium rounded-full hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors ${
                    (!playlistName.trim() || isSubmitting) ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? 'Creating...' : 'Create Playlist'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}