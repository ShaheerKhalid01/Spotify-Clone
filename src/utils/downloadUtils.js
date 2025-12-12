// Utility functions for handling downloads

export const downloadFile = async (url, filename) => {
  try {
    // In a real app, this would be an actual download
    // For now, we'll simulate it with a timeout
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return a mock file path or URL
    return `/downloads/${filename}`;
  } catch (error) {
    console.error('Download failed:', error);
    throw error;
  }
};

export const saveDownloadedNaat = (naat) => {
  try {
    const downloads = JSON.parse(localStorage.getItem('downloadedNaats') || '[]');
    
    // Check if already downloaded
    const alreadyExists = downloads.some(dl => dl.track.id === naat.id);
    if (alreadyExists) {
      return { success: false, message: 'Already downloaded' };
    }
    
    // Create download entry
    const download = {
      id: `dl-${Date.now()}`,
      track: naat,
      downloadedAt: new Date().toISOString(),
      size: Math.floor(Math.random() * 5 + 2) + ' MB', // Random size between 2-7MB
      path: `/downloads/${naat.id}.mp3`
    };
    
    // Save to localStorage
    const updatedDownloads = [...downloads, download];
    localStorage.setItem('downloadedNaats', JSON.stringify(updatedDownloads));
    
    return { success: true, data: download };
  } catch (error) {
    console.error('Error saving download:', error);
    return { success: false, error: error.message };
  }
};

export const removeDownloadedNaat = (id) => {
  try {
    const downloads = JSON.parse(localStorage.getItem('downloadedNaats') || '[]');
    const updatedDownloads = downloads.filter(dl => dl.id !== id);
    localStorage.setItem('downloadedNaats', JSON.stringify(updatedDownloads));
    return { success: true };
  } catch (error) {
    console.error('Error removing download:', error);
    return { success: false, error: error.message };
  }
};
