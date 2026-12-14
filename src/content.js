// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  // --- Secret Date / Password Protection ---
  password: {
    code: '1812',
    title: 'enter a secret date',
    subtitle: 'a date only we know ♡',
    buttonText: 'UNLOCK ♡',
    errorMessages: [
      'no babee!',
      'no try 1812',
    ],
    sticker: '/images/hello-kitty-crying.jpg',
  },

  welcome: {
    greeting: 'hello ',
    name: 'my love',
    question: 'would you like to open your gift?',
    yesButton: 'YES PLEASE',
    noButton: 'NO THANKS',
  },

  noThanks: {
    message: "i promise you'll like it",
    tryAgainButton: 'TRY AGAIN',
  },

  menu: {
    title: 'pick a gift',
    subtitle: 'choose one to open ↓',
    items: [
      { id: 'memories', icon: '📸', sticker: '/images/hello-kitty-camera.jpg', label: 'Captured\nMemories' },
      { id: 'flowers', icon: '🌷', sticker: '/images/hello-kitty-flowers.jpg', label: 'Virtual\nFlowers' },
      { id: 'song', icon: '🎵', sticker: '/images/hello-kitty-music.jpg', label: 'our\nsong' },
      { id: 'letter', icon: '💌', sticker: '/images/hello-kitty-cake.jpg', label: 'Love\nLetter' },
    ],
  },

  memories: {
    title: 'our memories',
    returnButton: 'RETURN',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'love' },
      { src: '/images/memory5.jpg', label: '❤️', tag: 'always' },
      { src: '/images/memory6.jpg', label: '❤️', tag: 'mine' },
      { src: '/images/memory7.jpg', label: '❤️', tag: 'us' },
      { src: '/images/memory8.jpg', label: '❤️', tag: 'favorite' },
      { src: '/images/memory9.jpg', label: '❤️', tag: 'beautiful' },
      { src: '/images/memory10.jpg', label: '❤️', tag: 'together' },
      { src: '/images/memory11.jpg', label: '❤️', tag: 'forever' },
    ],
  },



  flowers: {
    title: 'for you',
    returnButton: 'RETURN',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
  `"I'll love you till the day that I die"`,
  `"U make me feel like I'm home again"`,
  `"But even when i quiet , I love you baby I promise"`,
  `"If i had to choose again , I would still choose you"`,
  `"I'm not perfect.. I'll annoy you , piss u off , say stupid things. But i promise you I'll love you more than anyone in the world"`,
  `"You're my favorite part of everyday, even the moments we're apart"`,
  `"I'm so lucky to have a caring, loving, sweet, kind and beautiful person in my life and it's you"`,
  `"For all the days that you made me feel loved and appreciated, I'm out of words to tell you how grateful I am to have you"`,
],
  },

  song: {
    title: 'our song',
    returnButton: 'RETURN',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    returnButton: 'RETURN',
    message: `To my favorite person 
Happy birthday, I hope your day is as amazing and special as you are. Today is all about you , and I hope it's filled with laughter,love and everything that makes you happy.
Thank you for being such an incredible person, your kindness , strength, and positivity inspire everyone around you, I'm so grateful to have you in my life.
I hope this year brings you closer to all your dreams and fills your life with endless joy and beautiful moments. You deserve all the happiness in the world.
Enjoy your day to the fullest. Celebrate , make wonderful memories and know how Loved and appreciated you're 
With all my love 
Shahd`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
