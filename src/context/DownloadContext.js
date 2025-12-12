'use client';
import { createContext, useContext, useState } from 'react';

const DownloadContext = createContext();

export function DownloadProvider({ children }) {
  const [downloads, setDownloads] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('downloads');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const addDownload = (track) => {
    setDownloads(prev => {
      const newDownloads = [...prev, track];
      if (typeof window !== 'undefined') {
        localStorage.setItem('downloads', JSON.stringify(newDownloads));
      }
      return newDownloads;
    });
  };

  return (
    <DownloadContext.Provider value={{ downloads, addDownload }}>
      {children}
    </DownloadContext.Provider>
  );
}

export const useDownloads = () => {
  const context = useContext(DownloadContext);
  if (!context) {
    throw new Error('useDownloads must be used within a DownloadProvider');
  }
  return context;
};