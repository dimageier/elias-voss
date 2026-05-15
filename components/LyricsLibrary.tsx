"use client";

import { useState } from "react";
import { Album, Lyrics, Track } from "@/lib/types";
import { LyricsViewer } from "./LyricsViewer";
import { Search } from "lucide-react";

interface LyricsLibraryProps {
  albums: Album[];
  lyrics: Lyrics[];
  currentTrackId?: string;
  onPlayTrack: (track: Track, album: Album) => void;
}

export function LyricsLibrary({ albums, lyrics, currentTrackId, onPlayTrack }: LyricsLibraryProps) {
  const [search, setSearch] = useState("");
  const [selectedLyrics, setSelectedLyrics] = useState<{ lyrics: Lyrics; track: Track; album: Album } | null>(null);

  // Flatten all tracks with their albums and lyrics
  const allEntries = albums.flatMap(album =>
    album.tracks.map(track => {
      const lyric = lyrics.find(l => l.trackId === track.id);
      return { album, track, lyric };
    })
  ).filter(entry => entry.lyric); // Only show tracks that have lyrics

  const filtered = allEntries.filter(({ track, album, lyric }) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      track.title.toLowerCase().includes(q) ||
      album.title.toLowerCase().includes(q) ||
      (lyric?.content || "").toLowerCase().includes(q)
    );
  });

  const openLyrics = (entry: { album: Album; track: Track; lyric: Lyrics }) => {
    setSelectedLyrics({
      lyrics: entry.lyric,
      track: entry.track,
      album: entry.album,
    });
  };

  const closeLyrics = () => setSelectedLyrics(null);

  const handlePlayFromViewer = () => {
    if (selectedLyrics) {
      onPlayTrack(selectedLyrics.track, selectedLyrics.album);
    }
  };

  return (
    <section id="lyrics" className="max-w-6xl mx-auto px-6 pb-28 pt-4">
      <div className="mb-9">
        <div className="section-title">CHAPTER III</div>
        <h2 className="display tracking-[-3px]">Lyrics & Meditations</h2>
      </div>

      {/* Elegant Search */}
      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-5 top-4 text-[#666]" size={17} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search lyrics, titles, albums..."
          className="input-lux w-full pl-12 py-[15px] text-base"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length > 0 ? (
          filtered.map(({ album, track, lyric }, idx) => {
            const isCurrent = track.id === currentTrackId;
            return (
              <div
                key={track.id}
                onClick={() => openLyrics({ album, track, lyric: lyric! })}
                className={`lyric-card interactive ${isCurrent ? "current" : ""}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="font-medium text-[17px] tracking-tight leading-tight mb-px">{track.title}</div>
                    <div className="text-xs text-[#777]">{album.title} · {album.year}</div>
                  </div>
                  {isCurrent && (
                    <div className="px-3 py-px text-[10px] tracking-widest bg-[#C9A962] text-black rounded-full font-medium self-start">NOW PLAYING</div>
                  )}
                </div>

                <div className="text-sm text-[#B3B3B3] line-clamp-3 font-poetic leading-[1.65]">
                  {lyric?.content.split("\n").slice(0, 3).join(" · ")}
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-16 text-center text-[#555]">No lyrics match your search.</div>
        )}
      </div>

      {selectedLyrics && (
        <LyricsViewer
          isOpen={true}
          lyrics={selectedLyrics.lyrics}
          track={selectedLyrics.track}
          album={selectedLyrics.album}
          isCurrentTrack={selectedLyrics.track.id === currentTrackId}
          onClose={closeLyrics}
          onPlay={handlePlayFromViewer}
        />
      )}
    </section>
  );
}
