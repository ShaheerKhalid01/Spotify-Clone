export const allTracks = [
  {
    id: '1',
    title: "Ya Nabi Salam Alayka",
    shortName: "Salam Ya Nabi",
    cover: "/naat1.jpg",
    audio: "/naat1.mp3",
    duration: "3:45",
    lyrics: `Ya Nabi Salaam 'Alayka
Ya Rasool Salaam 'Alayka
Ya Habeeb Salaam 'Alayka
Salawatu'llah 'Alayk

Peace be upon you, O Prophet
Peace be upon you, O Messenger
Peace be upon you, O Beloved
Blessings of Allah be upon you`
  },
  {
    id: '2',
    title: "Tajdar-e-Haram",
    shortName: "Tajdar-e-Haram",
    cover: "/naat2.jpg",
    audio: "/naat2.mp3",
    duration: "4:20",
    lyrics: `Tajdar-e-Haram Ho Nigah-e-Karam
Aaj Bhi Sajda Karta Hai Jo Uddhar Jaake

O King of the Haram, bestow your merciful gaze
Even today, those who go there prostrate before you`
  },
  {
    id: '3',
    title: "Mere Ujre Huwe Makam Pe",
    shortName: "Ujre Huwe Makam",
    cover: "/naat3.jpg",
    audio: "/naat3.mp3",
    duration: "5:10",
    lyrics: `Mere Ujre Huwe Makam Pe Koi Aa Ke To Dekhe
Kisi Aashiq Ka Dil Hai, Koi Aa Ke To Dekhe

Come and see this ruined place of mine
It's a lover's heart, come and see`
  },
  {
    id: '4',
    title: "Madine Ka Bulawa Aaya Hai",
    shortName: "Madine Ka Bulawa",
    cover: "/naat4.jpg",
    audio: "/naat4.mp3",
    duration: "4:45",
    lyrics: `Madine Ka Bulawa Aaya Hai, Chalo Chale Chalo
Dil Ke Darwaze Khol Ke, Chalo Chale Chalo

The call of Madinah has come, let's go, let's go
Opening the doors of our hearts, let's go, let's go`
  },
  {
    id: '5',
    title: "Dil Se Jo Baat Nikalti Hai",
    shortName: "Dil Se Jo Baat",
    cover: "/naat5.jpg",
    audio: "/naat5.mp3",
    duration: "4:00",
    lyrics: `Dil Se Jo Baat Nikalti Hai, Asar Rakhti Hai
Par Nahi, Taaqat-e-Parwaaz Magar Rakhti Hai

The words that come from the heart have an impact
Even if they don't have the power to fly`
  }
];

// Create a map for easy lookup
export const trackMap = allTracks.reduce((map, track) => {
  map[track.id] = track;
  return map;
}, {});
