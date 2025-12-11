'use client';
import { useState, useEffect } from 'react';

export default function MasjidPage() {
  const [location, setLocation] = useState(null);
  const [masjids, setMasjids] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // This would typically use the browser's Geolocation API
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          // Default to a major city if location access is denied
          setLocation({ lat: 24.7136, lng: 46.6753 }); // Riyadh coordinates
        }
      );
    } else {
      // Default to a major city if geolocation is not supported
      setLocation({ lat: 24.7136, lng: 46.6753 });
    }
  }, []);

  const findMasjids = () => {
    if (!location) return;
    
    setLoading(true);
    
    // In a real app, this would be an API call to a masjid finder service
    // For now, we'll use mock data
    setTimeout(() => {
      setMasjids([
        { id: 1, name: 'Masjid Al-Haram', distance: '2.5 km', prayerTimes: { fajr: '5:00 AM', dhuhr: '12:30 PM', asr: '3:45 PM', maghrib: '6:30 PM', isha: '8:00 PM' } },
        { id: 2, name: 'Masjid An-Nabawi', distance: '3.1 km', prayerTimes: { fajr: '5:05 AM', dhuhr: '12:35 PM', asr: '3:50 PM', maghrib: '6:35 PM', isha: '8:05 PM' } },
        { id: 3, name: 'Masjid Al-Aqsa', distance: '4.2 km', prayerTimes: { fajr: '5:10 AM', dhuhr: '12:40 PM', asr: '3:55 PM', maghrib: '6:40 PM', isha: '8:10 PM' } },
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Find Masjids Near You</h1>
      
      <div className="bg-gray-800 p-6 rounded-lg mb-6">
        <h2 className="text-lg font-semibold text-white mb-4">Your Location</h2>
        {location ? (
          <div className="mb-4">
            <p className="text-gray-300">Latitude: {location.lat.toFixed(4)}</p>
            <p className="text-gray-300">Longitude: {location.lng.toFixed(4)}</p>
          </div>
        ) : (
          <p className="text-gray-400">Detecting your location...</p>
        )}
        
        <button
          onClick={findMasjids}
          disabled={!location || loading}
          className={`px-4 py-2 rounded-full ${loading ? 'bg-gray-600' : 'bg-green-600 hover:bg-green-700'} text-white font-medium`}
        >
          {loading ? 'Searching...' : 'Find Nearby Masjids'}
        </button>
      </div>

      {masjids.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Nearby Masjids</h2>
          {masjids.map((masjid) => (
            <div key={masjid.id} className="bg-gray-800 p-4 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-white">{masjid.name}</h3>
                  <p className="text-gray-400 text-sm">{masjid.distance} away</p>
                </div>
                <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">Open Now</span>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-700">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Prayer Times</h4>
                <div className="grid grid-cols-5 gap-2 text-center">
                  {Object.entries(masjid.prayerTimes).map(([prayer, time]) => (
                    <div key={prayer} className="bg-gray-700 p-2 rounded">
                      <div className="text-xs text-gray-400 capitalize">{prayer}</div>
                      <div className="text-white font-medium">{time}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
                View on Map
              </button>
            </div>
          ))}
        </div>
      )}
      
      {!loading && masjids.length === 0 && location && (
        <div className="text-center py-8">
          <p className="text-gray-400">Click the button above to find masjids near you</p>
        </div>
      )}
    </div>
  );
}
