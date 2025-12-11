'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function QuranPage() {
  const [surah, setSurah] = useState(null);

  // Sample list of Surahs
  const surahs = [
    { id: 1, name: 'Al-Fatiha', verses: 7, audio: '/quran/1.mp3' },
    { id: 2, name: 'Al-Baqarah', verses: 286, audio: '/quran/2.mp3' },
    { id: 3, name: 'Aal-e-Imran', verses: 200, audio: '/quran/3.mp3' },
    { id: 4, name: 'An-Nisa', verses: 176, audio: '/quran/4.mp3' },
    { id: 5, name: 'Al-Ma\'idah', verses: 120, audio: '/quran/5.mp3' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Quran Recitation</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {surahs.map((s) => (
          <div 
            key={s.id} 
            className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
            onClick={() => setSurah(s)}
          >
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold mr-4">
                {s.id}
              </div>
              <div>
                <h3 className="text-white font-medium">{s.name}</h3>
                <p className="text-gray-400 text-sm">{s.verses} verses</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {surah && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 p-4 border-t border-gray-800">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
              <h3 className="text-white">Now Playing: {surah.name}</h3>
              <p className="text-gray-400 text-sm">Quran Recitation</p>
            </div>
            <audio
              src={surah.audio}
              controls
              className="w-64"
            />
          </div>
        </div>
      )}
    </div>
  );
}
