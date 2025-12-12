'use client';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center text-center p-4">
      <div>
        <h1 className="text-4xl font-bold text-white mb-4">Track Not Found</h1>
        <p className="text-gray-400 mb-8">The track you're looking for doesn't exist or has been removed.</p>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-medium transition-colors"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
