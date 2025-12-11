'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { FaSearch, FaBell, FaUserAlt, FaChevronDown } from 'react-icons/fa';

export default function Header({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  const navItems = [
    { name: 'Home', path: '/', text: 'Home' },
    { name: 'Trending', path: '/trending', text: 'Trending' },
    { name: 'NewReleases', path: '/new-releases', text: 'New Releases' },
    { name: 'Popular', path: '/popular', text: 'Popular' },
    { name: 'Reciters', path: '/reciters', text: 'Reciters' },
  ];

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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        isScrolled ? 'bg-gradient-to-r from-gray-900 to-black shadow-lg' : 'bg-gradient-to-r from-gray-900 to-gray-800'
      }`}
    >
      <div className="w-full h-full max-w-screen-2xl mx-auto px-6 flex items-center justify-between">
        {/* Left Section - Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mr-2">
              <span className="text-black font-bold text-xl">N</span>
            </div>
            <span className="text-white text-2xl font-bold hidden md:inline-block">Nasheed Player</span>
          </Link>
        </div>
        
        {/* Center Section - Navigation Buttons */}
        <div className="hidden md:flex flex-1 justify-center">
          <nav className="flex items-center space-x-2 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => (
              <Link 
                key={item.name}
                href={item.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  pathname === item.path 
                    ? 'bg-white/10 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.text || item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Section - Search and User Controls */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:block w-64">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  placeholder="Search..."
                  className="w-full bg-gray-800 text-white text-sm rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <FaSearch className="absolute left-3 top-2.5 text-gray-400" />
              </div>
            </form>
          </div>

          <div className="flex items-center space-x-4">
            {!isLoggedIn ? (
              <button
                onClick={() => setIsLoggedIn(true)}
                className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Sign In
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <button className="text-gray-300 hover:text-white">
                  <FaBell className="text-xl" />
                </button>
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 bg-black bg-opacity-70 hover:bg-opacity-100 rounded-full p-1 pr-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                      <FaUserAlt className="text-gray-300" />
                    </div>
                    <span className="text-sm font-medium text-white">User</span>
                    <FaChevronDown className={`text-gray-400 text-xs transition-transform ${
                      showUserMenu ? 'transform rotate-180' : ''
                    }`} />
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-50">
                      <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">Account</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">Profile</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">Settings</a>
                      <div className="border-t border-gray-700 my-1"></div>
                      <button 
                        onClick={() => setIsLoggedIn(false)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                      >
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="md:hidden text-gray-300 hover:text-white focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}