// src/data/songs.js
export const songs = [
  {
    id: 1,
    title: "Mere Huzoor Sallallahu Alayhi Wasallam",
    artist: "Junaid Jamshed",
    album: "Jashan-e-Madina",
    cover: "/images/naat-covers/naat1.jpg",
    duration: "8:42",
    audio: "/audio/naat1.mp3",
    genre: "Naat",
    year: 2004,
    liked: true
  },
  {
    id: 2,
    title: "Tajdar-e-Haram",
    artist: "Atif Aslam",
    album: "Coke Studio",
    cover: "/images/naat-covers/naat2.jpg",
    duration: "10:16",
    audio: "/audio/naat2.mp3",
    genre: "Naat",
    year: 2016,
    liked: true
  },
  {
    id: 3,
    title: "Durood-e-Pak",
    artist: "Sami Yusuf",
    album: "Al-Mu'allim",
    cover: "/images/naat-covers/naat3.jpg",
    duration: "4:35",
    audio: "/audio/naat3.mp3",
    genre: "Naat",
    year: 2003,
    liked: true
  },
  {
    id: 4,
    title: "Muhammad (S.A.W) Ka Roza",
    artist: "Owais Raza Qadri",
    album: "Muhammad (S.A.W) Ka Roza",
    cover: "/images/naat-covers/naat4.jpg",
    duration: "6:22",
    audio: "/audio/naat4.mp3",
    genre: "Naat",
    year: 2012,
    liked: true
  },
  {
    id: 5,
    title: "Ya Nabi Salam Alayka",
    artist: "Maher Zain",
    album: "Thank You Allah",
    cover: "/images/naat-covers/naat5.jpg",
    duration: "4:58",
    audio: "/audio/naat5.mp3",
    genre: "Naat",
    year: 2009,
    liked: true
  },
  {
    id: 6,
    title: "Mastana Hoke Hum Toh Aaye Hain",
    artist: "Nusrat Fateh Ali Khan",
    album: "Naat Collection",
    cover: "/images/naat-covers/naat6.jpg",
    duration: "12:45",
    audio: "/audio/naat6.mp3",
    genre: "Qawwali Naat",
    year: 1995,
    liked: true
  },
  {
    id: 7,
    title: "Madiney Ka Gulzaar Aa Gaya",
    artist: "Mishary Rashid Alafasy",
    album: "Nurul Habib",
    cover: "/images/naat-covers/naat7.jpg",
    duration: "5:30",
    audio: "/audio/naat7.mp3",
    genre: "Naat",
    year: 2015,
    liked: true
  },
  {
    id: 8,
    title: "Tere Jiya Mein Aisa Samaya",
    artist: "Sami Yusuf",
    album: "Al-Mu'allim",
    cover: "/images/naat-covers/naat3.jpg",
    duration: "3:45",
    audio: "/audio/naat8.mp3",
    genre: "Naat",
    year: 2003,
    liked: true
  },
  {
    id: 9,
    title: "Shah-e-Madina",
    artist: "Owais Raza Qadri",
    album: "Shah-e-Madina",
    cover: "/images/naat-covers/naat4.jpg",
    duration: "7:12",
    audio: "/audio/naat9.mp3",
    genre: "Naat",
    year: 2010,
    liked: true
  },
  {
    id: 10,
    title: "Rahmatul Lil Alameen",
    artist: "Maher Zain",
    album: "Rahmatul Lil Alameen",
    cover: "/images/naat-covers/naat5.jpg",
    duration: "5:15",
    audio: "/audio/naat10.mp3",
    genre: "Naat",
    year: 2021,
    liked: true
  }
];

export const playlists = [
  {
    id: 'pl-1',
    name: 'Best of Naats',
    description: 'The most beloved Naat collection',
    cover: '/images/naat-covers/playlist1.jpg',
    tracks: [1, 2, 3, 4, 5]
  },
  {
    id: 'pl-2',
    name: 'Peaceful Naats',
    description: 'Soothing Naats for the soul',
    cover: '/images/naat-covers/playlist2.jpg',
    tracks: [2, 4, 5, 7, 10]
  },
  {
    id: 'pl-3',
    name: 'Classic Naats',
    description: 'Timeless Naat collection',
    cover: '/images/naat-covers/playlist3.jpg',
    tracks: [1, 3, 6, 8, 9]
  }
];

export const recentlyPlayed = [
  { songId: 1, playedAt: '2023-05-15T14:30:00Z' },
  { songId: 3, playedAt: '2023-05-14T20:15:00Z' },
  { songId: 5, playedAt: '2023-05-13T18:30:00Z' },
  { songId: 2, playedAt: '2023-05-12T16:45:00Z' },
  { songId: 7, playedAt: '2023-05-11T15:20:00Z' }
];