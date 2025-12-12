/**
 * Format seconds into MM:SS format
 * @param {number} seconds - The duration in seconds
 * @returns {string} Formatted time string (e.g., "3:45")
 */
export const formatTime = (seconds) => {
  if (isNaN(seconds) || seconds === 0) return '0:00';
  
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

/**
 * Parse MM:SS or M:SS time string into seconds
 * @param {string} timeString - Time string in MM:SS or M:SS format
 * @returns {number} Total seconds
 */
export const parseTimeString = (timeString) => {
  if (!timeString) return 0;
  
  const [minutes, seconds] = timeString.split(':').map(Number);
  return (minutes * 60) + (seconds || 0);
};
