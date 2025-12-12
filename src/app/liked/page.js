"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaHeart, FaPlay, FaPause, FaEllipsisH, FaMusic, FaRegHeart } from 'react-icons/fa';
import { useLocalStorage } from '@/utils/localStorage';

export default function LikedNaats() {
  const [favorites, setFavorites] = useLocalStorage('favoriteNaats', []);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const router = useRouter();
  const audioRef = useRef(null);
  
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().catch(e => {
        console.error('Playback failed:', e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [currentTrack, isPlaying]);

  const togglePlay = (track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleToggleFavorite = (track, e) => {
    e?.stopPropagation();
    if (favorites.some(fav => fav.id === track.id)) {
      setFavorites(favorites.filter(fav => fav.id !== track.id));
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <FaRegHeart className="text-6xl text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">No liked naats yet</h2>
          <p className="text-gray-400 mb-6">Naats you like will appear here</p>
          <button 
            onClick={() => router.push('/')}
            className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors"
          >
            Browse Naats
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-4 md:p-8">
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Liked Naats/Recitations</h1>
        </div>
      </header>

      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => {
              if (currentTrack) {
                togglePlay(currentTrack);
              } else if (favorites.length > 0) {
                togglePlay(favorites[0]);
              }
            }}
            className="w-16 h-16 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-105"
          >
            {isPlaying && currentTrack ? <FaPause /> : <FaPlay className="ml-1" />}
          </button>
        </div>

        <div className="mt-8">
          <div className="grid grid-cols-12 gap-4 text-gray-400 text-sm font-medium border-b border-gray-800 pb-2 mb-4">
            <div className="col-span-1">#</div>
            <div className="col-span-5">TITLE</div>
            <div className="col-span-3">ARTIST</div>
            <div className="col-span-2">ALBUM</div>
            <div className="col-span-1 text-right">DURATION</div>
          </div>

          {favorites.map((song, index) => (
            <div 
              key={song.id}
              className="group grid grid-cols-12 gap-4 items-center py-3 px-2 rounded hover:bg-white/10"
              onDoubleClick={() => togglePlay(song)}
            >
              <div className="col-span-1 text-gray-400 group-hover:text-white text-center">
                {(currentTrack?.id === song.id && isPlaying) ? (
                  <div className="w-4 h-4 flex items-center justify-center mx-auto">
                    <div className="w-1 h-4 bg-green-500 mx-0.5 animate-pulse"></div>
                    <div className="w-1 h-4 bg-green-500 mx-0.5 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1 h-4 bg-green-500 mx-0.5 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                ) : (
                  <span className="group-hover:hidden">{index + 1}</span>
                )}
                <button 
                  className="hidden group-hover:block text-white mx-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay(song);
                  }}
                >
                  {currentTrack?.id === song.id && isPlaying ? <FaPause /> : <FaPlay />}
                </button>
              </div>
              <div className="col-span-5 flex items-center">
                <div className="w-10 h-10 bg-gray-700 mr-3 flex-shrink-0 rounded overflow-hidden">
                  <img 
                    src={song.cover} 
                    alt={song.title} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xOSAxNGExMCAxMCAwIDEgMS0xOCAwIDEwIDEwIDAgMCAxIDE4IDB6Ii8+PHBhdGggZD0iTTEyIDE2YTIgMiAwIDEgMCAwLTQgMiAyIDAgMCAwIDAgNHoiLz48cGF0aCBkPSJNMTIgOHY0Ii8+PC9zdmc+';
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-white font-medium truncate">{song.title}</p>
                  <p className="text-sm text-gray-400 truncate">{song.shortName || song.artist}</p>
                </div>
              </div>
              <div className="col-span-3 text-gray-400 truncate">{song.album || 'Single'}</div>
              <div className="col-span-2 text-right text-gray-400">
                <div className="flex items-center justify-end space-x-4">
                  <button
                    onClick={(e) => handleToggleFavorite(song, e)}
                    className="text-green-500 hover:text-green-400"
                    title="Remove from favorites"
                  >
                    <FaHeart />
                  </button>
                  <span>{song.duration}</span>
                  <button 
                    className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaEllipsisH />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack?.audio}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}