import { allTracks } from '@/data/tracks';

export const getRelatedTracks = (currentTrackId, count = 3) => {
  // Filter out the current track and get random tracks
  return allTracks
    .filter(track => track.id !== currentTrackId)
    .sort(() => 0.5 - Math.random())
    .slice(0, count);
};

export const formatTime = (seconds) => {
  if (isNaN(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
};

export const checkIfDownloaded = (trackId) => {
  if (typeof window === 'undefined') return false;
  const downloads = JSON.parse(localStorage.getItem('downloadedNaats') || '[]');
  return downloads.some(dl => dl.track.id === trackId);
};
