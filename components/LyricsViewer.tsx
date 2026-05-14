"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Copy } from "lucide-react";
import { Album, Lyrics, Track } from "@/lib/types";
import { toast } from "sonner";

interface LyricsViewerProps {
  isOpen: boolean;
  lyrics: Lyrics | null;
  track: Track | null;
  album: Album | null;
  isCurrentTrack: boolean;
  onClose: () => void;
  onPlay: () => void;
}

export function LyricsViewer({ isOpen, lyrics, track, album, isCurrentTrack, onClose, onPlay }: LyricsViewerProps) {
  if (!lyrics || !track) return null;

  const lines = lyrics.content.split("\n");

  const copyLyrics = () => {
    navigator.clipboard.writeText(lyrics.content);
    toast.success("Lyrics copied to clipboard");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[130] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-4 md:p-8" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.35 }}
            className="relative w-full max-w-4xl bg-[#0a0a0a] border border-[#222] rounded-3xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-7 right-7 text-[#777] hover:text-white z-10">
              <X size={23} />
            </button>

            <div className="grid md:grid-cols-5">
              {/* Left sidebar info */}
              <div className="md:col-span-2 bg-black/50 p-9 md:p-10 border-b md:border-b-0 md:border-r border-[#222] flex flex-col">
                {album && (
                  <div className="mb-8">
                    <img src={album.cover} alt="" className="w-full max-w-[210px] rounded-2xl shadow-xl border border-white/5" />
                  </div>
                )}

                <div>
                  <div className="uppercase tracking-[3.5px] text-xs text-[#C9A962] mb-1">LYRICS</div>
                  <div className="font-serif text-[32px] leading-none tracking-[-1.5px] mb-2">{track.title}</div>
                  <div className="text-[#A3A3A3]">{album?.title} · {album?.year}</div>
                </div>

                <div className="flex-1" />

                <div className="space-y-3">
                  <button 
                    onClick={onPlay} 
                    className="btn-lux gold w-full justify-center py-4 flex gap-2 items-center"
                  >
                    <Play size={16} /> {isCurrentTrack ? "NOW PLAYING" : "PLAY THIS TRACK"}
                  </button>
                  <button onClick={copyLyrics} className="btn-lux w-full justify-center flex gap-2 items-center text-sm">
                    <Copy size={15} /> COPY LYRICS
                  </button>
                </div>
              </div>

              {/* Lyrics Content */}
              <div className="md:col-span-3 p-9 md:p-12 overflow-auto max-h-[82vh]">
                <div className="lyrics-viewer">
                  {lines.map((line, index) => (
                    <div key={index} className="lyrics-line">
                      {line.trim() === "" ? <span className="block h-3" /> : line}
                    </div>
                  ))}
                </div>
                <div className="h-16" />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
