"use client";

import { useState } from "react";
import { Album, Track } from "@/lib/types";
import { AlbumModal } from "./AlbumModal";
import { motion } from "framer-motion";

interface DiscographyProps {
  albums: Album[];
  onPlayTrack: (track: Track, album: Album) => void;
  onPlayAlbum: (album: Album) => void;
  currentTrackId?: string;
}

export function Discography({ albums, onPlayTrack, onPlayAlbum, currentTrackId }: DiscographyProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  return (
    <section id="discography" className="max-w-7xl mx-auto px-6 pt-8 pb-24">
      <div className="flex items-end justify-between mb-9">
        <div>
          <div className="section-title">CHAPTER II</div>
          <h2 className="display tracking-[-2.1px]">Discography</h2>
        </div>
        <div className="hidden md:block text-right text-xs text-[#777] max-w-[240px]">
          Five albums. Each a world unto itself.
        </div>
      </div>

      {/* Masonry-style elegant grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {albums.map((album, index) => (
          <motion.div
            key={album.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.035, 0.2) }}
            onClick={() => setSelectedAlbum(album)}
            className="album-card group"
          >
            <div className="cover-wrap aspect-square">
              <img 
                src={album.cover} 
                alt={album.title} 
                className="w-full h-full object-cover" 
              />
              <div className="overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-xs text-[#C9A962] tracking-[2px] mb-1">{album.year}</div>
                <div className="font-serif text-white text-3xl leading-none tracking-[-1.6px] mb-1.5">{album.title}</div>
                <div className="text-xs text-[#B3B3B3]">{album.tracks.length} TRACKS</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AlbumModal
        album={selectedAlbum}
        isOpen={!!selectedAlbum}
        onClose={() => setSelectedAlbum(null)}
        onPlayTrack={(track, album) => {
          onPlayTrack(track, album);
          // Keep modal open or close - we keep open for browsing
        }}
        onPlayAlbum={(album) => {
          onPlayAlbum(album);
          setSelectedAlbum(null);
        }}
        currentTrackId={currentTrackId}
      />
    </section>
  );
}
