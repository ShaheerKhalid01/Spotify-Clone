export const naats = Array.from({ length: 25 }, (_, i) => {
  const fileIndex = (i % 5) + 1;
  const titles = [
    "Beautiful Naat by Famous Reciter",
    "Peaceful Nasheed for Relaxation",
    "Powerful Islamic Recitation",
    "Heart Touching Naat Sharif",
    "Popular Islamic Nasheed"
  ];
  
  const artists = [
    "Mishary Rashid Alafasy",
    "Maher Zain",
    "Sami Yusuf",
    "Mesut Kurtis",
    "Raef"
  ];

  return {
    id: i + 1,
    title: titles[i % titles.length],
    artist: artists[i % artists.length],
    shortName: `naat-${i + 1}`,
    cover: `/naat${fileIndex}.jpg`,
    audio: `/naat${fileIndex}.mp3`,
    duration: `${3 + (i % 3)}:${i % 2 === 0 ? '45' : '30'}`,
    album: "Islamic Collection Vol.1"
  };
});