'use client';

import { Inter } from 'next/font/google';
import { useState, useEffect } from 'react';
import './globals.css';
import { PlaylistProvider } from '@/context/PlaylistContext';
import { DownloadProvider } from '@/context/DownloadContext';
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import Footer from '@/components/Footer/Footer';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  if (!isMounted) {
    return (
      <html lang="en" className="h-full">
        <body className={`${inter.className} bg-black`} />
      </html>
    );
  }

  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white`}>
        <PlaylistProvider>
          <DownloadProvider>
            <div className="flex h-full">
              <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 overflow-y-auto">
                  {children}
                </main>
                <Footer />
              </div>
            </div>
          </DownloadProvider>
        </PlaylistProvider>
      </body>
    </html>
  );
}