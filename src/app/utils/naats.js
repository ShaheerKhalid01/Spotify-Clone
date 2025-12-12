// src/app/utils/naats.js
export const naats = [
  // Siedd's Nasheeds
  {
    id: 1,
    title: "Alam Nashrah",
    shortName: "Siedd",
    artist: "Siedd",
    cover: "/naat1.jpg",
    audio: "/naat1.mp3",
    type: "Nasheed",
    duration: "3:45",
    album: "Alam Nashrah"
  },
  {
    id: 2,
    title: "Remember Me",
    shortName: "Siedd",
    artist: "Siedd",
    cover: "/naat2.jpg",
    audio: "/naat2.mp3",
    type: "Nasheed",
    duration: "4:12",
    album: "Remember Me"
  },
  {
    id: 3,
    title: "Fly",
    shortName: "Siedd",
    artist: "Siedd",
    cover: "/naat3.jpg",
    audio: "/naat3.mp3",
    type: "Nasheed",
    duration: "3:20",
    album: "Fly"
  },

  // Maher Zain's Nasheeds
  {
    id: 4,
    title: "Ya Nabi Salam Alayka",
    shortName: "Maher Zain",
    artist: "Maher Zain",
    cover: "/naat4.jpg",
    audio: "/naat4.mp3",
    type: "Nasheed",
    duration: "4:58",
    album: "Thank You Allah"
  },
  {
    id: 5,
    title: "Palestine Will Be Free",
    shortName: "Maher Zain",
    artist: "Maher Zain",
    cover: "/naat5.jpg",
    audio: "/naat5.mp3",
    type: "Nasheed",
    duration: "4:12",
    album: "One"
  },
  {
    id: 6,
    title: "Muhammad (Peace Be Upon Him)",
    shortName: "Maher Zain",
    artist: "Maher Zain",
    cover: "/naat6.jpg",
    audio: "/naat6.mp3",
    type: "Nasheed",
    duration: "5:14",
    album: "Thank You Allah"
  },
  {
    id: 7,
    title: "Insha Allah",
    shortName: "Maher Zain",
    artist: "Maher Zain",
    cover: "/naat7.jpg",
    audio: "/naat7.mp3",
    type: "Nasheed",
    duration: "4:35",
    album: "Thank You Allah"
  },
  {
    id: 8,
    title: "The Chosen One",
    shortName: "Maher Zain",
    artist: "Maher Zain",
    cover: "/naat8.jpg",
    audio: "/naat8.mp3",
    type: "Nasheed",
    duration: "4:42",
    album: "Forgive Me"
  }
];

// Function to get a track by ID
export function getTrackById(id) {
  return naats.find(track => track.id.toString() === id.toString());
}