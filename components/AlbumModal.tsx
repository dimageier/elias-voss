"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Clock } from "lucide-react";
import { Album, Track } from "@/lib/types";
import { Vinyl } from "./Vinyl";

interface AlbumModalProps {
  album: Album | null;
  isOpen: boolean;
  onClose: () => void;
  onPlayTrack: (track: Track, album: Album) => void;
  onPlayAlbum: (album: Album) => void;
  currentTrackId?: string;
}

export function AlbumModal({ album, isOpen, onClose, onPlayTrack, onPlayAlbum, currentTrackId }: AlbumModalProps) {
  if (!album) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <motion.div 
              className="modal-panel max-w-[980px]"
              initial={{ opacity: 0, y: 40, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.985 }}
              transition={{ ease: [0.23, 1, 0.32, 1], duration: 0.36 }}
            >
              <button onClick={onClose} className="absolute top-6 right-6 z-10 text-[#A3A3A3] hover:text-white p-2">
                <X size={22} />
              </button>

              <div className="grid md:grid-cols-12 gap-x-9 p-9 md:p-12">
                {/* Cover */}
                <div className="md:col-span-5 mb-8 md:mb-0">
                  <div className="relative aspect-square rounded-2xl overflow-hidden border border-[#222] shadow-2xl">
                    <img src={album.cover} alt={album.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70" />
                  </div>
                  
                  <button 
                    onClick={() => onPlayAlbum(album)}
                    className="btn-lux gold w-full mt-5 py-[17px] flex items-center justify-center gap-2 text-sm tracking-[1px]"
                  >
                    <Play size={16} /> PLAY ENTIRE ALBUM
                  </button>

                  {/* Apple Music deep link */}
                  <a
                    href={
                      album.id === "alb_es" 
                        ? "https://music.apple.com/us/album/the-eternal-son/1888783993"
                        : album.id === "alb_pt"
                        ? "https://music.apple.com/us/album/the-paradise-trinity/1888892129"
                        : "https://music.apple.com/us/artist/dimitri-geier/1879197040"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lux w-full mt-3 py-[14px] flex items-center justify-center gap-2 text-sm tracking-[1px] border-[#C9A962]/60 text-[#C9A962]"
                  >
                    LISTEN ON APPLE MUSIC ↗
                  </a>
                </div>

                {/* Details + Tracklist */}
                <div className="md:col-span-7">
                  <div className="uppercase tracking-[3px] text-xs text-[#C9A962] mb-2">{album.year}</div>
                  <h2 className="font-serif text-[42px] md:text-[52px] leading-[0.96] tracking-[-2.2px] mb-4">{album.title}</h2>
                  
                  <p className="text-[#B3B3B3] leading-relaxed mb-9 text-[15px] pr-2">
                    {album.description}
                  </p>

                  <div className="mb-3 flex items-center justify-between px-1">
                    <div className="section-title">TRACKLIST</div>
                    <div className="text-xs text-[#666]">{album.tracks.length} TRACKS</div>
                  </div>

                  <div className="divide-y divide-[#1f1f1f] border-t border-[#1f1f1f]">
                    {album.tracks.length > 0 ? (
                      album.tracks.map((track, idx) => (
                        <div 
                          key={track.id} 
                          onClick={() => onPlayTrack(track, album)}
                          className={`track-row group ${currentTrackId === track.id ? "playing" : ""}`}
                        >
                          <div className="w-6 text-[#777] font-mono text-sm tabular-nums group-hover:text-[#C9A962] transition-colors">
                            {(idx + 1).toString().padStart(2, "0")}
                          </div>
                          <div className="flex-1 font-medium tracking-[-0.1px]">{track.title}</div>
                          <div className="flex items-center gap-3 text-[#777]">
                            <span className="font-mono text-xs tabular-nums">{track.duration}</span>
                            <Play size={15} className="opacity-40 group-hover:opacity-100 transition" />
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center text-[#555]">No tracks yet. Add some in the Studio.</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
