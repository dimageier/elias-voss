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

// Sample data - cinematic, moody, luxurious
export const SAMPLE_ALBUMS: Album[] = [
  {
    id: "alb_001",
    title: "Sable Hymns",
    cover: "https://picsum.photos/id/1016/800/800",
    year: 2023,
    description: "A meditation on silence and the spaces between notes. Recorded over three weeks in a remote 12th-century abbey in the Carpathians during the harshest winter in decades. The piano was left untuned intentionally. These are not songs — they are invocations.",
    tracks: [
      { id: "t_001", title: "The Unseen Choir", duration: "5:41", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyricsId: "lyr_001" },
      { id: "t_002", title: "Pale Procession", duration: "4:19", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyricsId: "lyr_002" },
      { id: "t_003", title: "Vestiges", duration: "6:03", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
      { id: "t_004", title: "Hymn for the Hollow", duration: "3:58", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyricsId: "lyr_003" },
    ],
  },
  {
    id: "alb_002",
    title: "The Weight of Light",
    cover: "https://picsum.photos/id/1033/800/800",
    year: 2022,
    description: "Where darkness meets the first fragile light of dawn. A collection of pieces written during a year of profound personal loss. The cello and piano weave together like two souls remembering how to speak. This album does not offer comfort. It offers company.",
    tracks: [
      { id: "t_005", title: "Between the Breaths", duration: "7:12", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", lyricsId: "lyr_004" },
      { id: "t_006", title: "Emberfall", duration: "4:47", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
      { id: "t_007", title: "Glass Reverie", duration: "5:29", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", lyricsId: "lyr_005" },
      { id: "t_008", title: "The Last Lantern", duration: "3:33", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    ],
  },
  {
    id: "alb_003",
    title: "Cinders of Dawn",
    cover: "https://picsum.photos/id/160/800/800",
    year: 2025,
    description: "The most recent offering. Recorded entirely at night in an abandoned concert hall in Prague. The natural reverb became the fifth instrument. These compositions explore the moment just before something ends — and the terrifying, beautiful possibility that it might begin again.",
    tracks: [
      { id: "t_009", title: "Threnody for Winter", duration: "6:51", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyricsId: "lyr_006" },
      { id: "t_010", title: "Last Light on the Thorn", duration: "4:08", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
      { id: "t_011", title: "A Wound That Sings", duration: "5:16", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
      { id: "t_012", title: "Return to Ash", duration: "8:02", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyricsId: "lyr_007" },
    ],
  },
  {
    id: "alb_004",
    title: "Liminal Hymns",
    cover: "https://picsum.photos/id/201/800/800",
    year: 2021,
    description: "Written during a period of voluntary exile in the Scottish Highlands. The music lives in the in-between — between major and minor, between melody and silence, between the human voice and the wind through ruined stone. A study in thresholds.",
    tracks: [
      { id: "t_013", title: "The Space Between Names", duration: "4:55", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
      { id: "t_014", title: "Fading on the Moor", duration: "6:37", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", lyricsId: "lyr_008" },
      { id: "t_015", title: "Vigil", duration: "3:49", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
      { id: "t_016", title: "What the Rain Remembers", duration: "5:21", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", lyricsId: "lyr_009" },
    ],
  },
  {
    id: "alb_005",
    title: "Velvet Ashes",
    cover: "https://picsum.photos/id/251/800/800",
    year: 2024,
    description: "An intimate, almost confessional work. Voice and prepared piano only. Captured in a single candlelit room over four nights. No overdubs. No safety net. These are the songs that kept me company when words failed. They are for those who have loved and lost in equal measure.",
    tracks: [
      { id: "t_017", title: "The Moth and the Flame", duration: "4:24", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyricsId: "lyr_010" },
      { id: "t_018", title: "Your Silence Is a Language", duration: "5:58", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
      { id: "t_019", title: "We Who Remain", duration: "7:10", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyricsId: "lyr_011" },
      { id: "t_020", title: "After the Applause", duration: "2:47", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    ],
  },
];

export const SAMPLE_LYRICS: Lyrics[] = [
  {
    id: "lyr_001",
    trackId: "t_001",
    content: "I have walked the corridors of sound\nWhere memory lingers like smoke on velvet\nThe choir sings without mouths\nAnd I am nothing but listening\n\nIn the space between the hammer and the string\nSomething older than grief is born\nI kneel not to pray, but to remember\nHow silence once held me like a mother\n\nOh, the unseen choir\nThey know my name\nThey have always known",
  },
  {
    id: "lyr_002",
    trackId: "t_002",
    content: "We move like figures in a dream\nPale coats brushing against the cold\nNo destination, only the motion\nOnly the snow that falls like forgiveness\n\nIf I could speak your name without breaking\nI would say it until my voice gave way\nBut some words are meant for the wind\nAnd some hearts are meant for the road\n\nPale procession, carry me home\nWherever home has gone",
  },
  {
    id: "lyr_003",
    trackId: "t_004",
    content: "There is a hymn for the hollow\nIt has no melody, only breath\nWe sing it when the night is too long\nAnd the stars have forgotten our names\n\nHollow, hollow\nFill me with your quiet\nTeach me how to disappear\nWithout leaving",
  },
  {
    id: "lyr_004",
    trackId: "t_005",
    content: "Between the breaths, there is a world\nWhere your hand still finds mine\nWhere the clock has not yet learned\nTo count the cost of love\n\nI hold the silence like a photograph\nFading at the edges, but never gone\nYou are the pause between heartbeats\nThe place where time forgets to move\n\nStay with me in the between\nWhere nothing ends, and nothing begins",
  },
  {
    id: "lyr_005",
    trackId: "t_007",
    content: "The glass remembers every touch\nEvery sigh against its surface\nIt holds the shape of what was\nLong after the hand has gone\n\nI am the reverie\nCaught between reflection and truth\nA beautiful fracture\nThat still lets the light through\n\nDo not mend me\nI was made to be seen this way",
  },
  {
    id: "lyr_006",
    trackId: "t_009",
    content: "Winter has a voice\nIt speaks in the language of endings\nOf things that were never meant to last\nBut loved anyway\n\nI have become fluent in its grammar\nThe slow collapse of light\nThe way the heart learns to contract\nAround an empty room\n\nThrenody for winter\nSing me to sleep\nOne last time",
  },
  {
    id: "lyr_007",
    trackId: "t_012",
    content: "We return to ash\nNot as punishment, but as mercy\nEverything beautiful eventually forgets\nHow to hold its shape\n\nI have burned for you\nIn languages the fire itself could not name\nAnd when the last ember blinked out\nI finally understood:\n\nSome loves are not meant to be kept\nThey are meant to illuminate\nThe darkness we must learn to love",
  },
  {
    id: "lyr_008",
    trackId: "t_014",
    content: "On the moor, the light is different\nIt does not arrive — it lingers\nLike a lover who cannot quite leave\nBut cannot stay\n\nI have watched the heather turn to shadow\nAnd the shadow turn to memory\nYou are everywhere and nowhere\nA name the wind refuses to carry\n\nFading on the moor\nI am learning how to become\nThe space you left behind",
  },
  {
    id: "lyr_009",
    trackId: "t_016",
    content: "The rain remembers everything\nThe names we whispered to the glass\nThe promises we made to the dark\nWhen we thought no one was listening\n\nEach drop is a confession\nEach puddle, a mirror\nI stand in the downpour\nAnd let it wash me clean of you\n\nBut the rain remembers\nAnd so, I suppose, do I",
  },
  {
    id: "lyr_010",
    trackId: "t_017",
    content: "I was the moth, you were the flame\nI knew the ending before I began\nStill I flew toward the light\nBecause some destructions feel like home\n\nYou burned me beautifully\nLeft wings of gold upon your floor\nAnd I, reduced to dust and wonder\nWould do it all again\n\nThe moth does not regret the flame\nOnly that the night must end",
  },
  {
    id: "lyr_011",
    trackId: "t_019",
    content: "We who remain\nCarry the weight of those who left\nIn our bones, in our breath\nIn the way we say goodbye too softly\n\nThere is no map for this country\nOnly the long road of remembering\nAnd the strange mercy\nOf waking up each morning\nStill able to love\n\nWe who remain\nWe are the song\nThat sings itself\nLong after the singer is gone",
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
