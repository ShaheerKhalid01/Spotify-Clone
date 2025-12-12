'use client';
import { useState, useEffect, useRef } from 'react';
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

export default function Player({ className = '' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [playlist, setPlaylist] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  // Handle play/pause
  const togglePlay = () => {
    if (!currentTrack) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error => {
        console.error('Playback failed:', error);
        alert('Failed to play audio. Please check the file path and format.');
      });
    }
    setIsPlaying(!isPlaying);
  };

  // Handle next track
  const playNextTrack = () => {
    if (playlist.length === 0) return;
    const nextIndex = (currentTrackIndex + 1) % playlist.length;
    setCurrentTrackIndex(nextIndex);
  };

  // Handle previous track
  const playPreviousTrack = () => {
    if (playlist.length === 0) return;
    const prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    setCurrentTrackIndex(prevIndex);
  };

  // Update current track when index changes
  useEffect(() => {
    if (playlist.length > 0 && currentTrackIndex >= 0 && currentTrackIndex < playlist.length) {
      setCurrentTrack(playlist[currentTrackIndex]);
      setIsPlaying(false); // Reset play state when track changes
    }
  }, [currentTrackIndex, playlist]);

  // Handle time updates
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
    setDuration(audioRef.current.duration || 0);
  };

  // Handle seek
  const handleSeek = (e) => {
    const seekTime = parseFloat(e.target.value);
    audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  // Handle volume change
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume / 100;
    setIsMuted(newVolume === 0);
  };

  // Toggle mute
  const toggleMute = () => {
    if (isMuted) {
      audioRef.current.volume = volume / 100;
    } else {
      audioRef.current.volume = 0;
    }
    setIsMuted(!isMuted);
  };

  // Format time (seconds to MM:SS)
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Function to add track to recent plays
  const addToRecentPlays = (track) => {
    try {
      const recentPlays = JSON.parse(localStorage.getItem('recentPlays') || '[]');
      const existingIndex = recentPlays.findIndex(item => item.track && item.track.id === track.id);
      
      let updatedRecents;
      if (existingIndex >= 0) {
        // Update existing entry
        updatedRecents = [...recentPlays];
        updatedRecents[existingIndex] = {
          ...updatedRecents[existingIndex],
          playedAt: new Date().toISOString()
        };
      } else {
        // Add new entry
        updatedRecents = [
          {
            id: `rec-${Date.now()}`,
            track,
            playedAt: new Date().toISOString(),
            progress: 0
          },
          ...recentPlays
        ].slice(0, 50); // Keep only the 50 most recent
      }
      
      localStorage.setItem('recentPlays', JSON.stringify(updatedRecents));
    } catch (error) {
      console.error('Error updating recent plays:', error);
    }
  };

  // Listen for playTrack events
  useEffect(() => {
    const handlePlayTrack = (e) => {
      const { track, trackList } = e.detail;
      
      // Update the player state
      setPlaylist(trackList || [track]);
      setCurrentTrack(track);
      setCurrentTrackIndex(0);
      
      // Add to recent plays
      addToRecentPlays(track);
      
      // Play the audio after a small delay to ensure state updates
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(error => {
            console.error('Auto-play failed:', error);
            setIsPlaying(false);
          });
        }
      }, 100);
    };

    window.addEventListener('playTrack', handlePlayTrack);
    return () => {
      window.removeEventListener('playTrack', handlePlayTrack);
    };
  }, []);

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 p-2 md:p-4 ${className}`}>
      <div className="max-w-screen-xl mx-auto">
        {/* Progress bar - full width on mobile */}
        <div className="w-full px-2 mb-2 md:mb-0">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1 bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Track Info - Visible on all screens */}
          <div className="flex items-center w-full md:w-1/4 min-w-0 px-2 md:px-0">
            {currentTrack && (
              <div className="flex items-center w-full">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-700 rounded mr-3 overflow-hidden flex-shrink-0">
                  <img 
                    src={currentTrack.cover} 
                    alt={currentTrack.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMzAwIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzFGMjEzNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5Q0EzQTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiPk5hYXQgQ292ZXI8L3RleHQ+PC9zdmc+";
                    }}
                  />
                </div>
                <div className="truncate min-w-0">
                  <p className="text-xs md:text-sm font-medium text-white truncate">{currentTrack.title}</p>
                  <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
                </div>
              </div>
            )}
          </div>

          {/* Main Controls */}
          <div className="w-full md:w-2/4 lg:w-1/2">
            <div className="flex flex-col items-center">
              <div className="flex items-center space-x-2 md:space-x-4">
                <button 
                  onClick={playPreviousTrack}
                  className="text-gray-400 hover:text-white p-2"
                  disabled={!currentTrack}
                >
                  <FaStepBackward className="w-4 h-4" />
                </button>
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transform transition-transform"
                  disabled={!currentTrack}
                >
                  {isPlaying ? (
                    <FaPause className="w-4 h-4 md:w-5 md:h-5" />
                  ) : (
                    <FaPlay className="w-4 h-4 md:w-5 md:h-5 ml-0.5" />
                  )}
                </button>
                <button 
                  onClick={playNextTrack}
                  className="text-gray-400 hover:text-white p-2"
                  disabled={!currentTrack}
                >
                  <FaStepForward className="w-4 h-4" />
                </button>
              </div>
              {/* Time Display - Only show on mobile */}
              <div className="flex items-center justify-between w-full px-2 text-xs text-gray-400 md:hidden mt-2">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>

          {/* Volume Control - Hidden on mobile */}
          <div className="hidden md:flex items-center justify-end w-1/4 min-w-[180px]">
            <button 
              onClick={toggleMute} 
              className="text-gray-400 hover:text-white mr-2"
            >
              {isMuted || volume === 0 ? (
                <FaVolumeMute className="w-5 h-5" />
              ) : (
                <FaVolumeUp className="w-5 h-5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-24 h-1 bg-gray-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
            />
          </div>

          {/* Mobile Volume Button - Only show on mobile */}
          <button 
            onClick={toggleMute} 
            className="md:hidden text-gray-400 hover:text-white p-2"
          >
            {isMuted || volume === 0 ? (
              <FaVolumeMute className="w-5 h-5" />
            ) : (
              <FaVolumeUp className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack?.audio}
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNextTrack}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={(e) => {
          console.error('Audio error:', e);
          alert('Error playing audio. Please check the file path and format.');
        }}
      />
    </div>
  );
}