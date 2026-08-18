export const story = {
  herName: 'Rose', herNickname: 'my favourite person', myName: 'Abel',
  // A YouTube song is played through the Music button after a visitor chooses to start it.
  relationshipDate: 'August 18, 2026', backgroundSong: '', youtubeVideoId: 'RDL13EzSZoM',
  finalMessage: 'And somehow, this became my favourite website in the world.',
  keepsakePhoto: '/photos/our-day.png',
  galleryPhotos: [
    { src: '/photos/our-day.png', title: 'Our day', note: 'One of my favourite memories.' }
  ],
  musicLibrary: [
    { id: 'our-song', title: 'Our song', artist: 'A song for us', youtubeVideoId: 'RDL13EzSZoM' }
  ],
  letter: [
    'You have a way of making ordinary days feel like they were quietly waiting for you to arrive.',
    'Somewhere between the little conversations, the laughter, and all the moments I pretended not to replay later, you became very important to me.',
    'I love your heart, your warmth, and the way being with you makes the world feel softer. Even your ridiculous little habits have become part of my favourite kind of happiness.',
    'There are probably a hundred easier ways I could have said all of this. But you do not feel ordinary to me. So I did not want to ask you in an ordinary way either.'
  ],
  memories: [
    { emoji: '☕', title: 'A small beginning', note: 'You probably did not know I remembered this.' },
    { emoji: '📸', title: 'One of my favourite days', note: 'Still one of my favourite pictures.' },
    { emoji: '🎵', title: 'Our song', note: 'Every time it plays, I think of you.' },
    { emoji: '💌', title: 'In trouble', note: 'This is when I realised I was in trouble. ❤️' }
  ],
  quiz: [
    ['Who fell first?', ['Him', 'Her', 'Both at the same time', 'Everyone except them knew already 😂']],
    ['Who starts an argument and then pretends nothing happened?', ['Him', 'Her', 'Both 😭', 'No comment']],
    ['Who gets jealous faster?', ['Him', 'Her', 'Neither', "They won't admit it"]],
    ['Who is more romantic?', ['Him', 'Her', 'Still waiting for proof 👀', 'It is a tie']],
    ['Who survives longer without texting?', ['Him', 'Her', 'Neither. Five minutes maximum.', 'Their phones would miss each other']],
    ['Who realised their feelings first?', ['Him', 'Her', 'Their friends knew before both of them', 'A secret third option']],
    ['Are these two ridiculously obvious together?', ['YES', 'Obviously yes', 'Everyone already knows', 'Why is there no no option? 😂']],
    ['What should happen next in their story?', ['They finally admit it', 'Someone proposes already', 'Stop making us wait', 'All of the above ❤️']]
  ]
} as const
