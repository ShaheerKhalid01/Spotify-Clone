'use client';
import { useState, useEffect } from 'react';
import { FaPlay, FaDownload, FaTrash, FaCheckCircle } from 'react-icons/fa';

export default function DownloadedPage() {
  const [downloadedNaats, setDownloadedNaats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    // In a real app, this would fetch from IndexedDB or local storage
    const fetchDownloadedNaats = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Get downloaded naats from localStorage or use sample data
        const savedDownloads = JSON.parse(localStorage.getItem('downloadedNaats') || '[]');
        
        if (savedDownloads.length > 0) {
          setDownloadedNaats(savedDownloads);
        } else {
          // Sample data if no downloads found
          const sampleDownloads = [
            { 
              id: 'd1', 
              track: { 
                id: '1', 
                title: 'Ya Nabi Salam Alayka', 
                shortName: 'Salam Ya Nabi', 
                cover: '/naat1.jpg', 
                audio: '/naat1.mp3', 
                duration: '3:45' 
              },
              downloadedAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
              size: '3.2 MB',
              path: '/downloads/naat1.mp3'
            },
            { 
              id: 'd2', 
              track: { 
                id: '2', 
                title: 'Tajdar-e-Haram', 
                shortName: 'Tajdar-e-Haram', 
                cover: '/naat2.jpg', 
                audio: '/naat2.mp3', 
                duration: '4:20' 
              },
              downloadedAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
              size: '4.1 MB',
              path: '/downloads/naat2.mp3'
            },
          ];
          setDownloadedNaats(sampleDownloads);
          localStorage.setItem('downloadedNaats', JSON.stringify(sampleDownloads));
        }
      } catch (error) {
        console.error('Error fetching downloaded naats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDownloadedNaats();
  }, []);

  const handlePlayTrack = (track) => {
    const playEvent = new CustomEvent('playTrack', { 
      detail: { 
        track: track.track,
        trackList: downloadedNaats.map(dl => dl.track)
      } 
    });
    window.dispatchEvent(playEvent);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    setShowDeleteConfirm(id);
  };

  const confirmDelete = (id, e) => {
    e.stopPropagation();
    setDeletingId(id);
    
    // Simulate delete operation
    setTimeout(() => {
      const updatedDownloads = downloadedNaats.filter(naat => naat.id !== id);
      setDownloadedNaats(updatedDownloads);
      localStorage.setItem('downloadedNaats', JSON.stringify(updatedDownloads));
      setDeletingId(null);
      setShowDeleteConfirm(null);
    }, 800);
  };

  const cancelDelete = (e) => {
    e.stopPropagation();
    setShowDeleteConfirm(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="pt-32 px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-800 rounded w-1/3 mb-8"></div>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="h-24 bg-gray-800 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Downloaded Naats</h1>
          <div className="flex items-center text-sm text-gray-400">
            <FaDownload className="mr-2" />
            <span>{downloadedNaats.length} items</span>
          </div>
        </div>
        
        {downloadedNaats.length > 0 ? (
          <div className="space-y-3">
            {downloadedNaats.map((item) => (
              <div 
                key={item.id}
                className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer group relative"
                onClick={() => handlePlayTrack(item)}
              >
                <div className="flex items-center">
                  <div className="relative w-16 h-16 flex-shrink-0 mr-4">
                    <img 
                      src={item.track.cover} 
                      alt={item.track.title}
                      className="w-full h-full object-cover rounded"
                      onError={(e) => {
                        e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMzAwIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzFGMjEzNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5Q0EzQTMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiPk5hYXQgQ292ZXI8L3RleHQ+PC9zdmc+";
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <FaPlay className="text-black text-xs ml-0.5" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white truncate">{item.track.title}</h3>
                    <p className="text-sm text-gray-400 truncate">{item.track.shortName}</p>
                    
                    <div className="mt-1 flex items-center text-xs text-gray-500">
                      <span>Downloaded on {formatDate(item.downloadedAt)}</span>
                      <span className="mx-2">•</span>
                      <span>{item.size}</span>
                      <span className="mx-2">•</span>
                      <span className="text-green-400 flex items-center">
                        <FaCheckCircle className="mr-1" /> Downloaded
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {showDeleteConfirm === item.id ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-red-400">Delete?</span>
                        <button 
                          onClick={(e) => confirmDelete(item.id, e)}
                          className="text-red-500 hover:text-red-400 p-2"
                          disabled={deletingId === item.id}
                        >
                          {deletingId === item.id ? 'Deleting...' : 'Yes'}
                        </button>
                        <button 
                          onClick={cancelDelete}
                          className="text-gray-400 hover:text-white p-2"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={(e) => handleDelete(item.id, e)}
                        className="text-gray-400 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-800/50 rounded-xl">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No downloads yet</h3>
            <p className="text-gray-400 mb-6">Your downloaded naats will appear here</p>
            <button className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-full font-medium transition-colors">
              Browse Naats
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
