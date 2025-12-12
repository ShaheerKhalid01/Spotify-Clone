"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FaPlay, FaPause, FaHeart, FaEllipsisH } from 'react-icons/fa';
import { usePlaylists } from '@/context/PlaylistContext';

export default function PlaylistPage() {
  const { name } = useParams();
  const router = useRouter();
  const { playlists } = usePlaylists();
  const [playlist, setPlaylist] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const audioRef = useState(null);

  useEffect(() => {
    if (name && playlists) {
      const decodedName = decodeURIComponent(name);
      const foundPlaylist = playlists.find(p => p.name === decodedName);
      setPlaylist(foundPlaylist || null);
    }
  }, [name, playlists]);

  const togglePlay = (track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  if (!playlist) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-8 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Playlist not found</h2>
          <button 
            onClick={() => router.push('/')}
            className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">{playlist.name}</h1>
        <p className="text-gray-400 mt-2">
          {playlist.tracks.length} {playlist.tracks.length === 1 ? 'naat' : 'naats'}
        </p>
      </header>

      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => {
              if (currentTrack) {
                togglePlay(currentTrack);
              } else if (playlist.tracks.length > 0) {
                togglePlay(playlist.tracks[0]);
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

          {playlist.tracks.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No naats in this playlist yet
            </div>
          ) : (
            playlist.tracks.map((track, index) => (
              <div 
                key={track.id}
                className="group grid grid-cols-12 gap-4 items-center py-3 px-2 rounded hover:bg-white/10"
                onDoubleClick={() => togglePlay(track)}
              >
                <div className="col-span-1 text-gray-400 group-hover:text-white text-center">
                  {(currentTrack?.id === track.id && isPlaying) ? (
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
                      togglePlay(track);
                    }}
                  >
                    {currentTrack?.id === track.id && isPlaying ? <FaPause /> : <FaPlay />}
                  </button>
                </div>
                <div className="col-span-5 flex items-center">
                  <div className="w-10 h-10 bg-gray-700 mr-3 flex-shrink-0 rounded overflow-hidden">
                    <img 
                      src={track.cover} 
                      alt={track.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xOSAxNGExMCAxMCAwIDEgMS0xOCAwIDEwIDEwIDAgMCAxIDE4IDB6Ii8+PHBhdGggZD0iTTEyIDE2YTIgMiAwIDEgMCAwLTQgMiAyIDAgMCAwIDAgNHoiLz48cGF0aCBkPSJNMTIgOHY0Ii8+PC9zdmc+';
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-medium truncate">{track.title}</p>
                    <p className="text-sm text-gray-400 truncate">{track.artist}</p>
                  </div>
                </div>
                <div className="col-span-3 text-gray-400 truncate">{track.album || 'Single'}</div>
                <div className="col-span-2 text-right text-gray-400">
                  <div className="flex items-center justify-end space-x-4">
                    <span>{track.duration || '0:00'}</span>
                    <button 
                      className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaEllipsisH />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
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