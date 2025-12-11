'use client';
import { useDownloads } from '../../context/DownloadContext';
import { FaDownload, FaPlay, FaClock } from 'react-icons/fa';
import Link from 'next/link';

export default function DownloadsPage() {
  const { downloads } = useDownloads();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Download History</h1>
      
      {downloads.length === 0 ? (
        <div className="text-center py-12">
          <FaDownload className="mx-auto text-4xl text-gray-500 mb-4" />
          <p className="text-gray-400">No downloads yet</p>
          <Link href="/" className="text-green-500 hover:underline mt-2 inline-block">
            Browse tracks
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {downloads.map((item) => (
            <div 
              key={`${item.id}-${item.timestamp}`}
              className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <button className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-400 transition-colors">
                  <FaPlay className="ml-1" />
                </button>
                <div>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.artist}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span className="flex items-center">
                  <FaClock className="mr-1" />
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
                <a
                  href={item.file}
                  download
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                  title="Download again"
                >
                  <FaDownload />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}