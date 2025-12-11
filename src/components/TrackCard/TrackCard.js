'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { FaPlay, FaPause } from 'react-icons/fa';

export default function TrackCard({ track, isFavorite, onToggleFavorite, type, index }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="group relative">
      <Link 
        href={`/track/${track.id}`}
        className="block"
        onClick={(e) => {
          // Only prevent default if clicking on buttons
          if (e.target.closest('button')) {
            e.preventDefault();
          }
        }}
      >
        <div className="bg-gray-800/50 hover:bg-gray-800/70 rounded-lg p-4 transition-all duration-300">
          {/* Card content */}
          <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
            <img 
              src={track.cover} 
              alt={track.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button
              onClick={togglePlay}
              className="absolute bottom-2 right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
            </button>
          </div>
          <h3 className="text-white font-medium truncate">{track.title}</h3>
          <p className="text-gray-400 text-sm truncate">{track.shortName}</p>
        </div>
      </Link>
      
      {/* Audio element for preview */}
      <audio
        ref={audioRef}
        src={track.audio}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Type Badge */}
      {type === 'popular' && index < 3 && (
        <div className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
          {index === 0 ? 'Trending' : 'Popular'}
        </div>
      )}
    </div>
  );
}