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

// Seeded random function for consistent ordering
const seededRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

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

// Function to group naats by artist with consistent random ordering
const groupNaatsByArtist = (naats) => {
  const grouped = {};
  
  // Create a seeded shuffle function for consistent ordering
  const seededShuffle = (array, seed) => {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(seededRandom(seed + i) * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  // Create a seed based on the artist name for consistent ordering
  const getSeed = (str) => {
    return str.split('').reduce((hash, char) => {
      return char.charCodeAt(0) + ((hash << 5) - hash);
    }, 0);
  };

  // First pass: group naats by artist
  naats.forEach(naat => {
    const artist = naat.artist || 'Unknown Artist';
    if (!grouped[artist]) {
      grouped[artist] = {
        name: artist,
        count: 0,
        image: naat.cover,
        naats: []
      };
    }
    grouped[artist].count++;
    grouped[artist].naats.push(naat);
  });

  // Second pass: shuffle each artist's naats using a consistent seed
  Object.values(grouped).forEach(reciter => {
    const seed = getSeed(reciter.name);
    reciter.naats = seededShuffle(reciter.naats, seed);
  });
  
  // Sort reciters alphabetically
  return Object.values(grouped).sort((a, b) => a.name.localeCompare(b.name));
};

export default function RecitersPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useLocalStorage('favoriteNaats', []);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reciters, setReciters] = useState([]);
  const [selectedReciter, setSelectedReciter] = useState(null);
  const audioRef = useRef(null);

  // Group naats by artist on component mount
  useEffect(() => {
    setReciters(groupNaatsByArtist(naats));
  }, []);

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

  const selectReciter = (reciter) => {
    setSelectedReciter(selectedReciter?.name === reciter.name ? null : reciter);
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
        {!selectedReciter ? (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Reciters</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {reciters.map((reciter) => (
                <div 
                  key={reciter.name}
                  onClick={() => selectReciter(reciter)}
                  className="bg-gray-800/50 hover:bg-gray-700/70 rounded-lg p-4 cursor-pointer transition-colors"
                >
                  <div className="relative aspect-square overflow-hidden rounded-full mb-3">
                    <img 
                      src={reciter.image} 
                      alt={reciter.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/placeholder.jpg';
                      }}
                    />
                  </div>
                  <h3 className="font-medium text-white text-center">{reciter.name}</h3>
                  <p className="text-gray-400 text-sm text-center">{reciter.count} naats</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setSelectedReciter(null)}
              className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
            >
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Reciters
            </button>
            
            <div className="mb-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-20 h-20 rounded-full overflow-hidden">
                  <img 
                    src={selectedReciter.image} 
                    alt={selectedReciter.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/placeholder.jpg';
                    }}
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{selectedReciter.name}</h1>
                  <p className="text-gray-400">{selectedReciter.count} naats</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {selectedReciter.naats.map((track) => (
                <TrackCard
                  key={`reciter-${track.id}`}
                  track={track}
                  isFavorite={favorites.some(fav => fav.id === track.id)}
                  onToggleFavorite={toggleFavorite}
                  isPlaying={currentTrack?.id === track.id && isPlaying}
                  onPlay={handlePlay}
                />
              ))}
            </div>
          </div>
        )}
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