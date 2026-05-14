"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Pause, SkipBack, SkipForward, X, Shuffle, Repeat, 
  Volume2, VolumeX, ChevronUp, ChevronDown 
} from "lucide-react";
import { Track, Album, formatTime } from "@/lib/types";
import { Visualizer } from "./Visualizer";
import { Vinyl } from "./Vinyl";
import { toast } from "sonner";

interface MusicPlayerProps {
  currentTrack: Track | null;
  currentAlbum: Album | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  shuffle: boolean;
  repeat: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onClose: () => void;
  onTrackEnd: () => void;
}

export function MusicPlayer({
  currentTrack,
  currentAlbum,
  isPlaying,
  currentTime,
  duration,
  shuffle,
  repeat,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onSeek,
  onToggleShuffle,
  onToggleRepeat,
  onClose,
  onTrackEnd,
}: MusicPlayerProps) {
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Audio setup and control
  useEffect(() => {
    if (!currentTrack) return;

    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.audioUrl);
      audioRef.current.volume = volume;
    } else {
      audioRef.current.src = currentTrack.audioUrl;
      audioRef.current.load();
    }

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      if (!isDragging) {
        // parent manages time via props, but we can sync if needed
      }
    };

    const handleEnded = () => {
      onTrackEnd();
    };

    const handleLoadedMetadata = () => {
      // duration comes from parent or we can use audio.duration
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [currentTrack, onTrackEnd, isDragging, volume]);

  // Sync play/pause with audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      audio.play().catch(() => {
        // Autoplay blocked or network issue
        toast.error("Playback blocked. Click play again.");
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  // Update audio time when currentTime prop changes (from parent polling)
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && Math.abs(audio.currentTime - currentTime) > 0.5) {
      audio.currentTime = currentTime;
    }
  }, [currentTime]);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !duration) return;
    
    const rect = progressRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = percent * duration;
    onSeek(newTime);
  }, [duration, onSeek]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleProgressClick(e);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !progressRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = percent * duration;
    onSeek(newTime);
  }, [isDragging, duration, onSeek]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const togglePlay = () => {
    if (isPlaying) onPause();
    else onPlay();
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullPlayer = () => {
    setShowFullPlayer(!showFullPlayer);
  };

  if (!currentTrack) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {/* MINI PLAYER - Always visible when track selected */}
      <AnimatePresence>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="mini-player"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Mini album art / vinyl */}
            <button onClick={toggleFullPlayer} className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shadow-inner">
                {currentAlbum ? (
                  <img 
                    src={currentAlbum.cover} 
                    alt={currentAlbum.title} 
                    className="w-full h-full object-cover" 
                  />
                ) : (
                  <div className="w-full h-full bg-[#222]" />
                )}
              </div>
            </button>

            <div className="min-w-0 flex-1 cursor-pointer" onClick={toggleFullPlayer}>
              <div className="font-medium text-[15px] tracking-[-0.2px] truncate">
                {currentTrack.title}
              </div>
              <div className="text-xs text-[#A3A3A3] truncate">
                {currentAlbum?.title} · {currentAlbum?.year}
              </div>
            </div>
          </div>

          {/* Mini Controls */}
          <div className="flex items-center gap-2">
            <button 
              onClick={onPrev} 
              className="p-2.5 text-[#A3A3A3] hover:text-white transition-colors"
              aria-label="Previous track"
            >
              <SkipBack size={17} />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-9 h-9 rounded-full bg-white/95 text-black flex items-center justify-center hover:bg-white transition-all active:scale-[0.96]"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={17} className="ml-0.5" />}
            </button>

            <button 
              onClick={onNext} 
              className="p-2.5 text-[#A3A3A3] hover:text-white transition-colors"
              aria-label="Next track"
            >
              <SkipForward size={17} />
            </button>
          </div>

          {/* Progress + Time (mini) */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-[280px] ml-4">
            <div className="text-[10px] tabular-nums text-[#6B6B6B] w-9 text-right">
              {formatTime(currentTime)}
            </div>
            <div 
              ref={progressRef}
              onClick={handleProgressClick}
              className="progress-container flex-1"
            >
              <div className="progress-fill" style={{ width: `${progress}%` }} />
              <div className="progress-handle" style={{ left: `${progress}%` }} />
            </div>
            <div className="text-[10px] tabular-nums text-[#6B6B6B] w-9">
              {formatTime(duration)}
            </div>
          </div>

          <div className="flex items-center gap-1 ml-2">
            <button 
              onClick={toggleFullPlayer}
              className="p-2 text-[#A3A3A3] hover:text-white hidden sm:block"
              aria-label="Expand player"
            >
              <ChevronUp size={18} />
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-[#6B6B6B] hover:text-[#A3A3A3] transition-colors"
              aria-label="Close player"
            >
              <X size={17} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* FULL IMMERSIVE PLAYER */}
      <AnimatePresence>
        {showFullPlayer && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 20 }}
              transition={{ ease: [0.23, 1, 0.32, 1], duration: 0.4 }}
              className="relative w-full max-w-[1080px] bg-[#0a0a0a] border border-[#222] rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Close */}
              <button 
                onClick={() => setShowFullPlayer(false)} 
                className="absolute top-6 right-6 z-10 p-3 text-[#A3A3A3] hover:text-white transition-colors"
              >
                <X size={22} />
              </button>

              <div className="grid md:grid-cols-5 gap-0">
                {/* Left: Large Art + Vinyl */}
                <div className="md:col-span-2 bg-black/40 p-10 md:p-14 flex flex-col items-center justify-center relative">
                  <div className="relative mb-8">
                    <div className="w-[240px] h-[240px] md:w-[280px] md:h-[280px] rounded-full overflow-hidden shadow-2xl border border-white/5">
                      {currentAlbum && (
                        <img 
                          src={currentAlbum.cover} 
                          alt={currentAlbum.title} 
                          className="w-full h-full object-cover" 
                        />
                      )}
                    </div>
                    {/* Overlaid spinning vinyl indicator */}
                    <div className="absolute -bottom-3 -right-3 scale-[0.58] opacity-90">
                      <Vinyl size={112} isRotating={isPlaying} rotationSpeed={18} />
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-[11px] tracking-[3px] text-[#C9A962] mb-1.5">NOW PLAYING</div>
                    <div className="font-serif text-[28px] leading-none tracking-[-1.2px] mb-2">{currentTrack.title}</div>
                    <div className="text-[#A3A3A3] text-[15px]">{currentAlbum?.title} <span className="text-xs opacity-60">· {currentAlbum?.year}</span></div>
                  </div>
                </div>

                {/* Right: Controls + Visualizer + Progress */}
                <div className="md:col-span-3 p-9 md:p-12 flex flex-col">
                  {/* Visualizer */}
                  <div className="mb-9">
                    <Visualizer isPlaying={isPlaying} barCount={14} className="h-16" />
                  </div>

                  {/* Large Progress */}
                  <div className="mb-2">
                    <div 
                      ref={progressRef}
                      onMouseDown={handleMouseDown}
                      onClick={handleProgressClick}
                      className="progress-container h-[5px] cursor-pointer"
                    >
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                      <div className="progress-handle" style={{ left: `${progress}%` }} />
                    </div>
                  </div>

                  <div className="flex justify-between text-xs text-[#6B6B6B] font-mono tabular-nums mb-8">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>

                  {/* Main Transport Controls */}
                  <div className="flex items-center justify-center gap-5 mb-9">
                    <button 
                      onClick={onToggleShuffle}
                      className={`p-3 rounded-full transition-all ${shuffle ? "text-[#C9A962]" : "text-[#A3A3A3] hover:text-white"}`}
                    >
                      <Shuffle size={19} />
                    </button>

                    <button onClick={onPrev} className="p-4 text-[#F4F4F4] hover:text-[#C9A962] transition-colors">
                      <SkipBack size={28} />
                    </button>

                    <button 
                      onClick={togglePlay}
                      className="w-[74px] h-[74px] rounded-full bg-[#C9A962] text-[#050505] flex items-center justify-center hover:bg-[#D4B87A] active:scale-[0.985] transition-all shadow-xl"
                    >
                      {isPlaying ? <Pause size={32} /> : <Play size={34} className="ml-1" />}
                    </button>

                    <button onClick={onNext} className="p-4 text-[#F4F4F4] hover:text-[#C9A962] transition-colors">
                      <SkipForward size={28} />
                    </button>

                    <button 
                      onClick={onToggleRepeat}
                      className={`p-3 rounded-full transition-all ${repeat ? "text-[#C9A962]" : "text-[#A3A3A3] hover:text-white"}`}
                    >
                      <Repeat size={19} />
                    </button>
                  </div>

                  {/* Volume */}
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-[#222]">
                    <button onClick={toggleMute} className="text-[#A3A3A3] hover:text-white">
                      {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                    <input 
                      type="range" 
                      min={0} 
                      max={1} 
                      step={0.01} 
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const v = parseFloat(e.target.value);
                        setVolume(v);
                        if (v > 0 && isMuted) setIsMuted(false);
                      }}
                      className="flex-1 accent-[#C9A962] cursor-pointer"
                    />
                    <div className="text-[10px] w-8 text-right font-mono text-[#6B6B6B]">
                      {Math.round((isMuted ? 0 : volume) * 100)}
                    </div>
                  </div>

                  {/* Track Info Footer */}
                  <div className="mt-6 pt-5 border-t border-[#222] text-xs text-[#6B6B6B]">
                    Press <span className="font-mono text-[#A3A3A3]">SPACE</span> to play or pause · 
                    <span className="font-mono text-[#A3A3A3]"> ← → </span> for navigation
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
