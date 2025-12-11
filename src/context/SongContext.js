'use client';
import { createContext, useState, useEffect, useRef, useCallback } from 'react';
import { songs as allSongs, playlists as defaultPlaylists, recentlyPlayed as initialRecent } from '@/data/songs';

export const SongContext = createContext();

export function SongProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [queue, setQueue] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [songs] = useState(allSongs);

  const audioRef = useRef(null);

  // Initialize data
  useEffect(() => {
    // Initialize playlists with default playlists from data
    const playlistsWithTracks = defaultPlaylists.map(playlist => ({
      ...playlist,
      tracks: playlist.tracks.map(songId => 
        allSongs.find(song => song.id === songId)
      ).filter(Boolean) // Remove any undefined songs
    }));

    // Add default playlists
    const initialPlaylists = [
      { 
        id: 'liked', 
        name: 'Liked Songs', 
        description: 'Your liked songs',
        cover: '/images/liked-songs.jpg',
        tracks: [] 
      },
      { 
        id: 'recent', 
        name: 'Recently Played', 
        description: 'Your recently played tracks',
        cover: '/images/recently-played.jpg',
        tracks: initialRecent
          .sort((a, b) => new Date(b.playedAt) - new Date(a.playedAt))
          .map(item => allSongs.find(song => song.id === item.songId))
          .filter(Boolean)
      },
      ...playlistsWithTracks
    ];

    setPlaylists(initialPlaylists);
    
    // Initialize liked songs (from localStorage if available)
    const savedLikes = typeof window !== 'undefined' ? 
      JSON.parse(localStorage.getItem('likedSongs') || '[]') : [];
    setLikedSongs(savedLikes);
  }, []);

  // Handle play/pause
  const togglePlay = useCallback((song = null) => {
    if (song) {
      setCurrentSong(song);
      setIsPlaying(true);
      
      // Add to recently played
      setRecentlyPlayed(prev => {
        const filtered = prev.filter(s => s.id !== song.id);
        const updated = [song, ...filtered].slice(0, 50);
        
        // Update Recently Played playlist
        setPlaylists(prev => 
          prev.map(playlist => 
            playlist.id === 'recent' 
              ? { ...playlist, tracks: updated }
              : playlist
          )
        );
        
        return updated;
      });
      
      // If queue is empty, set a default queue (e.g., current playlist or all songs)
      if (queue.length === 0) {
        const queueSource = currentPlaylist?.tracks?.length 
          ? currentPlaylist.tracks 
          : allSongs;
        setQueue(queueSource);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  }, [queue, currentPlaylist]);

  // Handle next/previous
  const playNext = useCallback(() => {
    if (!currentSong || queue.length === 0) return;
    
    let nextIndex;
    const currentIndex = queue.findIndex(song => song.id === currentSong.id);
    
    if (shuffle) {
      // Get a random index different from current
      do {
        nextIndex = Math.floor(Math.random() * queue.length);
      } while (nextIndex === currentIndex && queue.length > 1);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }
    
    const nextSong = queue[nextIndex];
    if (nextSong) {
      setCurrentSong(nextSong);
      setIsPlaying(true);
      
      // Add to recently played
      setRecentlyPlayed(prev => {
        const filtered = prev.filter(s => s.id !== nextSong.id);
        return [nextSong, ...filtered].slice(0, 50);
      });
    }
  }, [currentSong, queue, shuffle]);

  const playPrevious = useCallback(() => {
    if (!currentSong || queue.length === 0) return;
    
    const currentIndex = queue.findIndex(song => song.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    const prevSong = queue[prevIndex];
    
    if (prevSong) {
      setCurrentSong(prevSong);
      setIsPlaying(true);
      
      // Add to recently played
      setRecentlyPlayed(prev => {
        const filtered = prev.filter(s => s.id !== prevSong.id);
        return [prevSong, ...filtered].slice(0, 50);
      });
    }
  }, [currentSong, queue]);

  // Handle volume change
  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  // Toggle like status
  const toggleLike = useCallback((song) => {
    setLikedSongs(prev => {
      const isLiked = prev.some(s => s.id === song.id);
      const newLikes = isLiked 
        ? prev.filter(s => s.id !== song.id)
        : [...prev, song];
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('likedSongs', JSON.stringify(newLikes));
      }
      
      // Update Liked Songs playlist
      setPlaylists(prev => 
        prev.map(playlist => 
          playlist.id === 'liked' 
            ? { ...playlist, tracks: newLikes }
            : playlist
        )
      );
      
      return newLikes;
    });
  }, []);

  // Search functionality
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
    } else {
      const queryLower = query.toLowerCase();
      const results = allSongs.filter(song => 
        song.title.toLowerCase().includes(queryLower) ||
        song.artist.toLowerCase().includes(queryLower) ||
        song.album.toLowerCase().includes(queryLower) ||
        song.genre.toLowerCase().includes(queryLower)
      );
      setSearchResults(results);
    }
  }, []);

  // Handle time updates from audio element
  const handleTimeUpdate = useCallback(() => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  }, []);

  // Handle when audio ends
  const handleEnded = useCallback(() => {
    if (repeat === 'one') {
      // If repeat one is on, restart the current song
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      // Otherwise, play next song
      playNext();
    }
  }, [repeat, playNext]);

  // Handle seeking in the audio
  const handleSeek = useCallback((newTime) => {
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setProgress(newTime);
    }
  }, []);

  // Update audio element when current song changes
  useEffect(() => {
    if (audioRef.current) {
      // Load the new audio source
      if (currentSong?.audio) {
        audioRef.current.src = currentSong.audio;
        audioRef.current.load();
        
        // When metadata is loaded, update duration and play if needed
        const onLoadedMetadata = () => {
          setDuration(audioRef.current.duration);
          if (isPlaying) {
            audioRef.current.play().catch(error => {
              console.error('Error playing audio:', error);
              setIsPlaying(false);
            });
          }
        };
        
        audioRef.current.addEventListener('loadedmetadata', onLoadedMetadata);
        
        return () => {
          audioRef.current.removeEventListener('loadedmetadata', onLoadedMetadata);
        };
      }
    }
  }, [currentSong]);

  // Handle play/pause when isPlaying changes
  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch(error => {
        console.error('Error playing audio:', error);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Update volume when it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <SongContext.Provider
      value={{
        currentSong,
        isPlaying,
        volume,
        progress,
        duration,
        queue,
        playlists,
        currentPlaylist,
        recentlyPlayed,
        likedSongs,
        searchQuery,
        searchResults,
        togglePlay,
        playNext,
        playPrevious,
        handleVolumeChange,
        handleSeek,
        toggleLike,
        handleSearch,
        setQueue,
        setCurrentPlaylist,
        setPlaylists
      }}
    >
      {children}
      <audio
        ref={audioRef}
        src={currentSong?.audio}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onLoadedMetadata={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </SongContext.Provider>
  );
}