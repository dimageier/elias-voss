"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { Track, Album, PlayerState, formatTime } from "@/lib/types";
import { toast } from "sonner";

interface PlayerContextType {
  // State
  currentTrack: Track | null;
  currentAlbum: Album | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  shuffle: boolean;
  repeat: boolean;
  volume: number;
  queue: Track[];
  queueIndex: number;

  // Actions
  playTrack: (track: Track, album?: Album) => void;
  togglePlay: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  seek: (time: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  closePlayer: () => void;
  setVolume: (v: number) => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [currentAlbum, setCurrentAlbum] = useState<Album | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolumeState] = useState(0.85);
  const [queue, setQueue] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);

  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.volume = volume;

    const audio = audioRef.current;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration || 0);
    const onEnded = () => handleTrackEnd();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const handleTrackEnd = useCallback(() => {
    if (repeat) {
      // replay same track
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
      return;
    }
    next();
  }, [repeat]);

  const playTrack = useCallback((track: Track, album?: Album) => {
    const audio = audioRef.current;
    if (!audio) return;

    setCurrentTrack(track);
    if (album) setCurrentAlbum(album);

    // Build queue from album tracks if provided
    if (album) {
      const idx = album.tracks.findIndex(t => t.id === track.id);
      setQueue(album.tracks);
      setQueueIndex(idx >= 0 ? idx : 0);
    } else {
      setQueue([track]);
      setQueueIndex(0);
    }

    audio.src = track.audioUrl;
    audio.load();

    const playPromise = audio.play();
    if (playPromise) {
      playPromise.then(() => {
        setIsPlaying(true);
        setDuration(audio.duration || 0);
      }).catch(() => {
        toast.error("Unable to play audio. Please try again.");
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {
        toast.error("Playback failed");
      });
    }
  }, [isPlaying, currentTrack]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const next = useCallback(() => {
    if (!queue.length) return;

    let nextIdx = queueIndex + 1;
    if (nextIdx >= queue.length) {
      if (repeat) {
        nextIdx = 0;
      } else {
        setIsPlaying(false);
        return;
      }
    }

    if (shuffle && queue.length > 1) {
      // Pick random different track
      let randomIdx = Math.floor(Math.random() * queue.length);
      while (randomIdx === queueIndex) {
        randomIdx = Math.floor(Math.random() * queue.length);
      }
      nextIdx = randomIdx;
    }

    const nextTrack = queue[nextIdx];
    setQueueIndex(nextIdx);
    setCurrentTrack(nextTrack);

    const audio = audioRef.current;
    if (audio) {
      audio.src = nextTrack.audioUrl;
      audio.load();
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [queue, queueIndex, shuffle, repeat]);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // If > 3 seconds in, restart track
    if (currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    if (!queue.length) return;

    let prevIdx = queueIndex - 1;
    if (prevIdx < 0) prevIdx = repeat ? queue.length - 1 : 0;

    const prevTrack = queue[prevIdx];
    setQueueIndex(prevIdx);
    setCurrentTrack(prevTrack);

    audio.src = prevTrack.audioUrl;
    audio.load();
    audio.play().then(() => setIsPlaying(true)).catch(() => {});
  }, [queue, queueIndex, currentTime, repeat]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = Math.max(0, Math.min(time, duration));
      setCurrentTime(audio.currentTime);
    }
  }, [duration]);

  const toggleShuffle = useCallback(() => {
    const newShuffle = !shuffle;
    setShuffle(newShuffle);
    toast(newShuffle ? "Shuffle enabled" : "Shuffle disabled", { duration: 1200 });
  }, [shuffle]);

  const toggleRepeat = useCallback(() => {
    const newRepeat = !repeat;
    setRepeat(newRepeat);
    toast(newRepeat ? "Repeat enabled" : "Repeat disabled", { duration: 1200 });
  }, [repeat]);

  const closePlayer = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = "";
    }
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentAlbum(null);
    setCurrentTime(0);
    setDuration(0);
    setQueue([]);
  }, []);

  const changeVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input/textarea
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)) return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }
      if (e.code === "ArrowRight") {
        e.preventDefault();
        next();
      }
      if (e.code === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        // Let the page handle opening studio
        window.dispatchEvent(new CustomEvent("open-studio"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlay, next, prev]);

  const value: PlayerContextType = {
    currentTrack,
    currentAlbum,
    isPlaying,
    currentTime,
    duration,
    shuffle,
    repeat,
    volume,
    queue,
    queueIndex,
    playTrack,
    togglePlay,
    pause,
    next,
    prev,
    seek,
    toggleShuffle,
    toggleRepeat,
    closePlayer,
    setVolume: changeVolume,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
}
