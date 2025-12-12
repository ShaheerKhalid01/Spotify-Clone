'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { FaHome, FaSearch, FaPlus, FaHeart } from 'react-icons/fa';
import { usePlaylists } from '@/context/PlaylistContext';
import CreatePlaylistModal from '../CreatePlaylistModal';

const navItems = [
  { name: 'Home', href: '/', icon: <FaHome className="mr-3" /> },
  { name: 'Search', href: '/search', icon: <FaSearch className="mr-3" /> },
  { name: 'Liked Naats', href: '/liked', icon: <FaHeart className="mr-3" /> },
  { 
    name: 'Create Playlist', 
    icon: <FaPlus className="mr-3" />,
    onClick: true
  }
];

export default function Sidebar({ isOpen, onClose, className = '' }) {
  const pathname = usePathname();
  const { playlists } = usePlaylists();
  const [activeGradient, setActiveGradient] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    setActiveGradient(gradients[Math.floor(Math.random() * gradients.length)]);
  }, []);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar Container */}
      <div className={`
        fixed top-0 left-0 bottom-0 w-64 bg-gradient-to-b from-gray-900 to-black z-40
        transform transition-transform duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:relative lg:z-0
        ${className}
        flex flex-col
      `}>
        {/* Logo Section */}
        <div className="h-20 flex-shrink-0 flex items-center px-6">
          <h2 className="text-2xl font-bold relative z-10">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
              Nasheed Player
            </span>
          </h2>
        </div>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            {/* Navigation Items */}
            <nav className="space-y-1 mb-6">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                
                if (item.onClick) {
                  return (
                    <button
                      key={item.name}
                      onClick={() => setIsCreateModalOpen(true)}
                      className={`
                        flex items-center p-3 rounded-lg text-sm font-medium transition-all duration-300
                        group relative overflow-hidden w-full text-left
                        text-gray-400 hover:text-white hover:bg-gray-800/50
                      `}
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {item.icon}
                      </span>
                      <span className="relative z-10">{item.name}</span>
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      flex items-center p-3 rounded-lg text-sm font-medium transition-all duration-300
                      group relative overflow-hidden
                      ${
                        isActive 
                          ? 'text-white bg-gradient-to-r from-green-500/20 to-blue-500/20' 
                          : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                      }
                    `}
                    onClick={onClose}
                  >
                    <span className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-green-400' : ''}`}>
                      {item.icon}
                    </span>
                    <span className="relative z-10">{item.name}</span>
                    {isActive && (
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-green-400 to-blue-500 rounded-l" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Playlists Section */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
                Your Playlists
              </h3>
              <div className="space-y-1">
                {playlists.map((playlist) => (
                  <Link
                    key={playlist.id || playlist.name}
                    href={`/playlist/${encodeURIComponent(playlist.name)}`}
                    className={`
                      block p-2 text-sm rounded-md transition-colors
                      ${
                        pathname === `/playlist/${encodeURIComponent(playlist.name)}`
                          ? 'text-white bg-gray-800'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                      }`}
                    onClick={onClose}
                  >
                    {playlist.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Create Playlist Modal */}
        <CreatePlaylistModal 
          isOpen={isCreateModalOpen} 
          onClose={() => setIsCreateModalOpen(false)}
        />
      </div>
    </>
  );
}

const gradients = [
  'from-green-400 to-blue-500',
  'from-purple-500 to-pink-500',
  'from-yellow-400 to-red-500',
  'from-blue-400 to-indigo-500',
  'from-pink-500 to-rose-500',
  'from-orange-400 to-pink-500'
];