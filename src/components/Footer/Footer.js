import React from 'react';
import Link from 'next/link';
import { FaSpotify, FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaApple, FaGooglePlay } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300 border-t border-gray-700/50 mt-12">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-green-400 to-blue-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Logo and Description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2">
              <FaSpotify className="text-3xl text-green-500" />
              <span className="text-2xl font-bold text-white">Naat Player</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Listen to the best collection of Islamic Naats, Hamds, and Nasheeds. 
              Stream high-quality audio content anytime, anywhere.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/trending" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Trending
                </Link>
              </li>
              <li>
                <Link href="/popular" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Popular
                </Link>
              </li>
              <li>
                <Link href="/new-releases" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  New Releases
                </Link>
              </li>
              <li>
                <Link href="/genres" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Genres
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Legal & Support</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Naat Player. All rights reserved.
          </p>
          
          {/* App Download Buttons */}
          <div className="flex space-x-4">
            <a href="#" className="flex items-center justify-center px-4 py-2 bg-black/50 hover:bg-black/70 text-white rounded-full border border-gray-700 hover:border-green-400 transition-all duration-300">
              <FaApple className="mr-2" />
              <div className="text-left">
                <div className="text-[10px]">Download on the</div>
                <div className="text-sm font-semibold -mt-1">App Store</div>
              </div>
            </a>
            <a href="#" className="flex items-center justify-center px-4 py-2 bg-black/50 hover:bg-black/70 text-white rounded-full border border-gray-700 hover:border-green-400 transition-all duration-300">
              <FaGooglePlay className="mr-2" />
              <div className="text-left">
                <div className="text-[10px]">Get it on</div>
                <div className="text-sm font-semibold -mt-1">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;