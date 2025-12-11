'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FaPlay, FaPause, FaHeart, FaRegHeart, FaArrowLeft, FaDownload } from 'react-icons/fa';

// Mock data - in a real app, you would fetch this from an API
const mockTracks = Array.from({ length: 25 }, (_, i) => {
  const fileIndex = (i % 5) + 1;
  return {
    id: i + 1,
    title: `Naat ${i + 1} - ${['Tajdar-e-Haram', 'Madine Ka Bulaawa', 'Bhar Do Jholi', 'Mere Khuda', 'Ya Nabi'][i % 5]}`,
    artist: ['Atif Aslam', 'Junaid Jamshed', 'Adnan Sami', 'Maher Zain', 'Sami Yusuf'][i % 5],
    cover: `/naat${fileIndex}.jpg`,
    audio: `/naat${fileIndex}.mp3`,
    type: ["Naat", "Hamd", "Nasheed", "Salaam"][i % 4],
    plays: Math.floor(Math.random() * 1000000),
    duration: `${Math.floor(Math.random() * 3) + 2}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
    lyrics: `This is sample lyrics for track ${i + 1}...\n\nRepeat for multiple lines...`
  };
});

export default function TrackDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [track, setTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // In a real app, you would fetch the track data here
    const foundTrack = mockTracks.find(t => t.id === Number(params.id));
    if (foundTrack) {
      setTrack(foundTrack);
      // Check if track is in favorites
      const favorites = JSON.parse(localStorage.getItem('favoriteNaats') || '[]');
      setIsFavorite(favorites.some(fav => fav.id === foundTrack.id));
    }
  }, [params.id]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteNaats') || '[]');
    let newFavorites;
    
    if (isFavorite) {
      newFavorites = favorites.filter(fav => fav.id !== track.id);
    } else {
      newFavorites = [...favorites, track];
    }
    
    localStorage.setItem('favoriteNaats', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  const handleTimeUpdate = () => {
    if (!isSeeking) {
      setCurrentTime(audioRef.current?.currentTime || 0);
    }
  };

  const handleSeek = (e) => {
    const seekTime = parseFloat(e.target.value);
    setCurrentTime(seekTime);
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (!track) return <div className="min-h-screen bg-gray-900 text-white p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white p-4 md:p-8">
      <button 
        onClick={() => router.back()}
        className="mb-6 flex items-center text-gray-300 hover:text-white transition-colors"
      >
        <FaArrowLeft className="mr-2" /> Back to Browse
      </button>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Track Info */}
        <div className="lg:col-span-2 bg-gray-800/50 rounded-xl p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/3">
              <img 
                src={track.cover} 
                alt={track.title}
                className="w-full rounded-lg shadow-xl"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold">{track.title}</h1>
                  <p className="text-xl text-gray-300">{track.artist}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleFavorite}
                    className={`p-3 rounded-full ${
                      isFavorite 
                        ? 'text-green-500 hover:text-green-400' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                    title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFavorite ? <FaHeart size={24} /> : <FaRegHeart size={24} />}
                  </button>
                </div>
              </div>

              {/* Audio Player */}
              <div className="mt-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlay}
                    className="w-16 h-16 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    {isPlaying ? <FaPause size={24} /> : <FaPlay size={24} className="ml-1" />}
                  </button>
                  <a
                    href={track.audio}
                    download
                    className="w-12 h-12 border border-gray-600 hover:border-white rounded-full flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                    title="Download"
                  >
                    <FaDownload size={20} />
                  </a>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-1">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      value={currentTime}
                      onChange={handleSeek}
                      onMouseDown={() => setIsSeeking(true)}
                      onMouseUp={() => setIsSeeking(false)}
                      step="0.1"
                      className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                      style={{
                        background: `linear-gradient(to right, #10B981 0%, #10B981 ${
                          (currentTime / (duration || 1)) * 100
                        }%, #4B5563 ${
                          (currentTime / (duration || 1)) * 100
                        }%, #4B5563 100%)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">About This Track</h2>
                <div className="grid grid-cols-2 gap-4 text-gray-300">
                  <div>
                    <p className="text-sm text-gray-400">Type</p>
                    <p>{track.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Duration</p>
                    <p>{track.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Plays</p>
                    <p>{track.plays.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lyrics Section */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Lyrics</h2>
            <div className="bg-gray-900/50 p-4 rounded-lg whitespace-pre-line">
              {track.lyrics}
            </div>
          </div>
        </div>

        {/* Right Column - More Tracks */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">More Like This</h2>
          <div className="space-y-4">
            {mockTracks
              .filter(t => t.id !== track.id)
              .slice(0, 5)
              .map(similarTrack => (
                <div 
                  key={similarTrack.id}
                  className="flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/70 rounded-lg cursor-pointer transition-colors"
                  onClick={() => router.push(`/track/${similarTrack.id}`)}
                >
                  <img 
                    src={similarTrack.cover} 
                    alt={similarTrack.title}
                    className="w-12 h-12 rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{similarTrack.title}</h3>
                    <p className="text-sm text-gray-400 truncate">{similarTrack.artist}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={track.audio}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        preload="metadata"
      />
    </div>
  );
}