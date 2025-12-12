'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaPlay, FaPause, FaHeart, FaRegHeart, FaDownload, FaPlus } from 'react-icons/fa';
import { useDownloads } from '@/context/DownloadContext';
import dynamic from 'next/dynamic';
import { naats } from '@/app/utils/naats';

const PlaylistMenu = dynamic(
  () => import('@/components/PlaylistMenu/PlaylistMenu'),
  { ssr: false }
);

// TrackCard Component
function TrackCard({ track, isFavorite, onToggleFavorite, isPlaying, onPlay }) {
  const router = useRouter();
  const { addDownload } = useDownloads();
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);

  const handleCardClick = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;
    router.push(`/track/${track.id}`);
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    addDownload(track);
    const link = document.createElement('a');
    link.href = track.audio;
    link.download = `${track.title} - ${track.shortName}.mp3`.replace(/[^a-z0-9\s\-\.]/gi, '');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group bg-gray-800/50 hover:bg-gray-700/70 rounded-lg p-3 transition-all duration-300 h-full flex flex-col cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden rounded-md mb-3">
        <img 
          src={track.cover} 
          alt={track.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = '/placeholder.jpg';
            console.error('Failed to load image:', track.cover);
          }}
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlay(track);
          }}
          className={`absolute bottom-2 right-2 w-10 h-10 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-300 ${
            isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
        </button>
      </div>
      
      <div className="flex-grow">
        <h3 className="font-medium text-white line-clamp-2" title={track.title}>
          {track.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-1" title={track.shortName}>
          {track.shortName}
        </p>
      </div>
      
      <div className="flex items-center justify-between mt-2" onClick={e => e.stopPropagation()}>
        <span className="text-xs text-gray-400">{track.duration}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowPlaylistMenu(true);
            }}
            className="p-1 text-gray-400 hover:text-white transition-colors"
            title="Add to playlist"
          >
            <FaPlus size={14} />
          </button>
          <button
            onClick={handleDownload}
            className="p-1 text-gray-400 hover:text-white transition-colors"
            title="Download"
          >
            <FaDownload size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(track, e);
            }}
            className={`p-1 rounded-full ${
              isFavorite 
                ? 'text-green-500 hover:text-green-400' 
                : 'text-gray-400 hover:text-white'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>
      </div>

      {showPlaylistMenu && (
        <PlaylistMenu 
          track={track} 
          onClose={() => setShowPlaylistMenu(false)} 
        />
      )}
    </div>
  );
}

// useLocalStorage hook
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      if (typeof window === 'undefined') return initialValue;
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  };

  return [storedValue, setValue];
};

export default function Home() {
  const router = useRouter();
  const [favorites, setFavorites] = useLocalStorage('favoriteNaats', []);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Get trending naats (first 6)
  const trendingNaats = [...naats].slice(0, 6);
  
  // Get popular naats (next 6)
  const popularNaats = [...naats].slice(6, 12);

  const toggleFavorite = (track, e) => {
    e?.stopPropagation();
    if (favorites.some(fav => fav.id === track.id)) {
      setFavorites(favorites.filter(fav => fav.id !== track.id));
    } else {
      setFavorites([...favorites, track]);
    }
  };

  const handlePlay = (track) => {
    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white pt-16">
      <main className="max-w-7xl mx-auto p-4">
        {/* Trending Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Trending Naats</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {trendingNaats.map((track) => (
              <TrackCard
                key={`trending-${track.id}`}
                track={track}
                isFavorite={favorites.some(fav => fav.id === track.id)}
                onToggleFavorite={toggleFavorite}
                isPlaying={currentTrack?.id === track.id && isPlaying}
                onPlay={handlePlay}
              />
            ))}
          </div>
        </section>

        {/* Popular Section */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Popular Naats</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {popularNaats.map((track) => (
              <TrackCard
                key={`popular-${track.id}`}
                track={track}
                isFavorite={favorites.some(fav => fav.id === track.id)}
                onToggleFavorite={toggleFavorite}
                isPlaying={currentTrack?.id === track.id && isPlaying}
                onPlay={handlePlay}
              />
            ))}
          </div>
        </section>
      </main>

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