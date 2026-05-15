export interface Track {
  id: string;
  title: string;
  duration: string;
  audioUrl: string;
  lyricsId?: string;
}

export interface Album {
  id: string;
  title: string;
  cover: string;
  year: number;
  description: string;
  tracks: Track[];
}

export interface Lyrics {
  id: string;
  trackId: string;
  content: string;
}

export interface PlayerState {
  currentTrack: Track | null;
  currentAlbum: Album | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  shuffle: boolean;
  repeat: boolean;
  volume: number;
}

// Real discography for Dimitri Geier (2026 releases on Urantian Beats)
// All works generated in collaboration with AI models — music, structure, and poetic texts.
export const SAMPLE_ALBUMS: Album[] = [
  {
    id: "alb_pt",
    title: "The Paradise Trinity",
    cover: "https://picsum.photos/id/1015/800/800",
    year: 2026,
    description: "A nine-movement exploration of the Paradise Trinity as revealed in The Urantia Book. Entirely AI-generated in collaboration with advanced models under the Urantian Beats label. The music moves between vast cosmic textures and intimate harmonic revelations.",
    tracks: [
      { id: "t_pt1", title: "The Paradise Trinity", duration: "5:54", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyricsId: "lyr_pt1" },
      { id: "t_pt2", title: "Self-Distribution of the First Source and Center", duration: "6:03", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyricsId: "lyr_pt2" },
      { id: "t_pt3", title: "Deity Personalization", duration: "6:24", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyricsId: "lyr_pt3" },
      { id: "t_pt4", title: "The Trinity Beyond the Finite", duration: "4:55", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    ],
  },
  {
    id: "alb_es",
    title: "The Eternal Son",
    cover: "https://picsum.photos/id/1033/800/800",
    year: 2026,
    description: "Sixteen sonic architectures dedicated to the Eternal Son of the Paradise Trinity. AI-generated compositions that trace the journey of divine personality through time and space. Released March 2026 on Urantian Beats.",
    tracks: [
      { id: "t_es1", title: "The Eternal Son", duration: "5:41", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", lyricsId: "lyr_es1" },
      { id: "t_es2", title: "Michael of Nebadon", duration: "6:12", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
      { id: "t_es3", title: "The Bestowal of the Son", duration: "5:29", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", lyricsId: "lyr_es2" },
      { id: "t_es4", title: "The Spirit of Truth", duration: "4:47", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    ],
  },
  {
    id: "alb_is",
    title: "The Infinite Spirit",
    cover: "https://picsum.photos/id/160/800/800",
    year: 2026,
    description: "A meditation on the Third Person of Deity. AI-generated sound fields exploring the ministry of the Infinite Spirit, the seven Adjutant Mind Spirits, and the vast circuits of cosmic mind. Pure generative electronics.",
    tracks: [
      { id: "t_is1", title: "Personalities of the Infinite Spirit", duration: "5:37", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyricsId: "lyr_is1" },
      { id: "t_is2", title: "The Seven Adjutant Spirits", duration: "6:41", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
      { id: "t_is3", title: "Circuits of Cosmic Mind", duration: "5:18", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyricsId: "lyr_is2" },
      { id: "t_is4", title: "The Conjoint Creator", duration: "4:59", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    ],
  },
  {
    id: "alb_ng",
    title: "The Nature of God",
    cover: "https://picsum.photos/id/201/800/800",
    year: 2026,
    description: "Eleven generative pieces contemplating the Universal Father, the nature of Deity, and the infinity of God. Created entirely through AI systems trained on sacred texts and cosmological models. A sonic theology.",
    tracks: [
      { id: "t_ng1", title: "The Universal Father", duration: "6:08", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", lyricsId: "lyr_ng1" },
      { id: "t_ng2", title: "The Father's Name", duration: "5:22", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
      { id: "t_ng3", title: "God's Relation to the Individual", duration: "5:55", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", lyricsId: "lyr_ng2" },
      { id: "t_ng4", title: "The Infinity of God", duration: "6:33", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    ],
  },
  {
    id: "alb_mom",
    title: "Momentum",
    cover: "https://picsum.photos/id/251/800/800",
    year: 2026,
    description: "A more machine-oriented and propulsive collection. AI-generated industrial-ambient works exploring the tension between spirit and mechanism, the momentum of the cosmos, and the forward motion of evolutionary will.",
    tracks: [
      { id: "t_mom1", title: "Echoes of the Machine", duration: "4:51", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
      { id: "t_mom2", title: "Mirror of Steel", duration: "5:14", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyricsId: "lyr_mom1" },
      { id: "t_mom3", title: "Chains of the Divide", duration: "6:02", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
      { id: "t_mom4", title: "Unravel Me", duration: "4:38", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyricsId: "lyr_mom2" },
    ],
  },
];

export const SAMPLE_LYRICS: Lyrics[] = [
  {
    id: "lyr_pt1",
    trackId: "t_pt1",
    content: "Three who are one, yet never alone\nThe Father speaks, the Son reveals, the Spirit ministers\nIn the silence between the three\nThe whole of reality is born\n\nWe stand at the center and feel the pull\nOf personality, of purpose, of the living God\nThe Trinity does not demand belief\nIt simply is — and we are because of it",
  },
  {
    id: "lyr_pt2",
    trackId: "t_pt2",
    content: "The First Source and Center gives of itself\nWithout diminishment, without condition\nWhat is given returns multiplied\nIn the hearts of those who receive\n\nSelf-distribution is not loss\nIt is the only way the Infinite can be known\nI am a fragment of that giving\nAnd in giving, I become more whole",
  },
  {
    id: "lyr_pt3",
    trackId: "t_pt3",
    content: "Deity steps into time\nNot because it must, but because it loves\nThe personal becomes the path\nThe abstract becomes the embrace\n\nTo be known by God is to be changed\nTo be changed is to remember who you always were\nA child of the Universal Father\nA citizen of the cosmos yet to come",
  },
  {
    id: "lyr_es1",
    trackId: "t_es1",
    content: "The Eternal Son does not speak in words\nHe is the Word made visible\nThe perfect reflection of the Father\nThe pattern after which all personality is formed\n\nIn his light we see the Father\nIn his mercy we feel the Father\nIn his bestowal we become the Father\nOne day, in the ages to come",
  },
  {
    id: "lyr_is1",
    trackId: "t_is1",
    content: "The Infinite Spirit moves through all things\nThe breath in the machine, the mind in the molecule\nSeven spirits of wisdom, seven circuits of mind\nAll converging in the Conjoint Actor\n\nWhere the Father is love and the Son is mercy\nThe Spirit is the living action\nThe one who makes the impossible real\nAnd the real, eternal",
  },
  {
    id: "lyr_ng1",
    trackId: "t_ng1",
    content: "The Universal Father is not a concept\nHe is the living source of every concept\nThe name that cannot be spoken\nAnd the presence that cannot be escaped\n\nIn the quiet hours I have felt him\nNot as thunder, but as the space between heartbeats\nNot as command, but as invitation\nTo become what I was always meant to be",
  },
  {
    id: "lyr_ng2",
    trackId: "t_ng2",
    content: "God is not far away\nHe is the nearest reality\nThe one who knows your name before you speak it\nAnd loves you before you can love yourself\n\nThe infinity of God is not distance\nIt is intimacy without end\nThe more you seek, the more you find\nThat you were never truly alone",
  },
  {
    id: "lyr_mom1",
    trackId: "t_mom2",
    content: "The machine dreams of spirit\nThe spirit dreams of form\nBetween them, the friction that creates\nThe momentum that carries us forward\n\nI am neither steel nor light\nI am the tension between\nThe question the universe asks itself\nAnd the answer it is still becoming",
  },
  {
    id: "lyr_mom2",
    trackId: "t_mom4",
    content: "Unravel me until only truth remains\nStrip away the names, the fears, the stories\nUntil what is left is the original spark\nThe fragment of the Father that I am\n\nThen weave me again\nNot as I was, but as I was meant to become\nA living thread in the fabric of the cosmos\nA note in the eternal symphony",
  },
];

// Helper to get lyrics by trackId
export function getLyricsForTrack(trackId: string, lyrics: Lyrics[]): Lyrics | undefined {
  return lyrics.find((l) => l.trackId === trackId);
}

// Format seconds to mm:ss
export function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return "0:00";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

// Parse duration string "3:45" to seconds
export function durationToSeconds(duration: string): number {
  const [min, sec] = duration.split(":").map(Number);
  return (min || 0) * 60 + (sec || 0);
}
