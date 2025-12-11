'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { FaSearch } from 'react-icons/fa';
import { naats } from '../utils/naats';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [searchResults, setSearchResults] = useState([]);

  // Generate random naat images for categories
  const getRandomNaats = (count) => {
    const shuffled = [...naats].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const [categoryNaats] = useState(() => getRandomNaats(4));

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = naats.filter(naat => 
        naat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (naat.artist && naat.artist.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (naat.album && naat.album.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">Search</h1>
        
        {/* Search Bar */}
        <div className="relative mb-8">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What do you want to listen to?"
                className="w-full bg-gray-800 text-white text-lg rounded-full px-6 py-4 pl-14 focus:outline-none focus:ring-2 focus:ring-green-500"
                autoFocus
              />
              <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
            </div>
          </form>
        </div>

        {/* Search Results */}
        {searchQuery ? (
          <div>
            <h2 className="text-2xl font-semibold text-white mb-4">
              {searchResults.length > 0 ? 'Search Results' : 'No results found'}
            </h2>
            
            <div className="space-y-4">
              {searchResults.map((naat) => (
                <div 
                  key={naat.id || naat.title} 
                  className="flex items-center p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors cursor-pointer"
                  onClick={() => router.push(`/naat/${encodeURIComponent(naat.title)}`)}
                >
                  <div className="w-16 h-16 bg-gray-700 rounded-md overflow-hidden mr-4 flex-shrink-0">
                    <img 
                      src={naat.cover} 
                      alt={naat.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/placeholder-cover.jpg';
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{naat.title}</h3>
                    <p className="text-gray-400 text-sm truncate">{naat.artist}</p>
                  </div>
                  <div className="text-gray-400 text-sm ml-4 whitespace-nowrap">
                    {naat.duration || '3:45'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Browse Categories (shown when no search query) */
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">Browse all</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  name: 'Trending', 
                  color: 'from-indigo-500 to-blue-500'
                },
                { 
                  name: 'New Releases', 
                  color: 'from-green-500 to-emerald-500'
                },
                { 
                  name: 'Popular', 
                  color: 'from-rose-500 to-pink-500'
                },
                { 
                  name: 'Reciters', 
                  color: 'from-amber-500 to-yellow-500'
                }
              ].map((category, index) => {
                const naat = categoryNaats[index % categoryNaats.length];
                return (
                  <div 
                    key={category.name}
                    className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer"
                    onClick={() => setSearchQuery(category.name)}
                  >
                    {naat?.cover ? (
                      <img 
                        src={naat.cover} 
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800"></div>
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} mix-blend-overlay opacity-70`}></div>
                    <div className="absolute inset-0 flex items-end p-5">
                      <h3 className="text-white font-bold text-xl relative z-10">{category.name}</h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}