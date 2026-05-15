"use client";

import React, { useState, useEffect } from "react";
import { PlayerProvider, usePlayer } from "@/lib/player-context";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Discography } from "@/components/Discography";
import { LyricsLibrary } from "@/components/LyricsLibrary";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Studio } from "@/components/Studio";
import { SAMPLE_ALBUMS, SAMPLE_LYRICS, Album, Lyrics, Track } from "@/lib/types";
import { toast } from "sonner";

// Inner component that uses the player context
function DimitriGeierPortfolio() {
  const player = usePlayer();

  // Data state with localStorage persistence
  const [albums, setAlbums] = useState<Album[]>(SAMPLE_ALBUMS);
  const [lyrics, setLyrics] = useState<Lyrics[]>(SAMPLE_LYRICS);

  const [isStudioOpen, setIsStudioOpen] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const savedAlbums = localStorage.getItem("dimitri-geier-albums");
    const savedLyrics = localStorage.getItem("dimitri-geier-lyrics");

    if (savedAlbums) {
      try {
        setAlbums(JSON.parse(savedAlbums));
      } catch (e) {
        console.warn("Failed to parse saved albums");
      }
    }
    if (savedLyrics) {
      try {
        setLyrics(JSON.parse(savedLyrics));
      } catch (e) {
        console.warn("Failed to parse saved lyrics");
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("dimitri-geier-albums", JSON.stringify(albums));
  }, [albums]);

  useEffect(() => {
    localStorage.setItem("dimitri-geier-lyrics", JSON.stringify(lyrics));
  }, [lyrics]);

  // Keyboard shortcut for Studio (Cmd/Ctrl + K)
  useEffect(() => {
    const handleOpenStudio = () => setIsStudioOpen(true);
    window.addEventListener("open-studio", handleOpenStudio);
    return () => window.removeEventListener("open-studio", handleOpenStudio);
  }, []);

  // Data update handlers for Studio
  const handleAlbumsChange = (newAlbums: Album[]) => {
    setAlbums(newAlbums);
  };

  const handleLyricsChange = (newLyrics: Lyrics[]) => {
    setLyrics(newLyrics);
  };

  // Navigation
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // Player helpers
  const handlePlayTrack = (track: Track, album: Album) => {
    player.playTrack(track, album);
    // Subtle toast only on first play from library
    if (!player.currentTrack || player.currentTrack.id !== track.id) {
      // toast is handled inside context for errors; here we can skip or add success
    }
  };

  const handlePlayAlbum = (album: Album) => {
    if (album.tracks.length === 0) {
      toast.error("This album has no tracks yet");
      return;
    }
    player.playTrack(album.tracks[0], album);
    toast.success(`Playing ${album.title}`);
  };

  const handleTrackEnd = () => {
    player.next();
  };

  const openStudio = () => setIsStudioOpen(true);
  const closeStudio = () => setIsStudioOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar onNavigate={scrollToSection} onOpenStudio={openStudio} />

      <Hero onScrollToAbout={() => scrollToSection("about")} />

      <About />

      <Discography 
        albums={albums} 
        onPlayTrack={handlePlayTrack} 
        onPlayAlbum={handlePlayAlbum}
        currentTrackId={player.currentTrack?.id}
      />

      {/* Music Section Header */}
      <div id="music" className="max-w-6xl mx-auto px-6 pt-6 pb-8">
        <div className="section-title">THE SOUND</div>
        <h2 className="display tracking-[-2.1px] mb-2">Music Experience</h2>
        <p className="text-[#A3A3A3] max-w-md">Click any track from the albums above or the lyrics library. The player will follow you across the site.</p>
      </div>

      <LyricsLibrary 
        albums={albums} 
        lyrics={lyrics} 
        currentTrackId={player.currentTrack?.id}
        onPlayTrack={handlePlayTrack}
      />

      {/* Elegant Footer */}
      <footer className="border-t border-[#1f1f1f] py-14 px-6 text-center text-xs tracking-widest text-[#555]">
        <div>DIMITRI GEIER — URANTIAN BEATS • 2026</div>
        <div className="mt-1 opacity-50">FOR LISTENING IN THE QUIET HOURS</div>
      </footer>

      {/* Global Floating Mini + Full Player */}
      <MusicPlayer
        currentTrack={player.currentTrack}
        currentAlbum={player.currentAlbum}
        isPlaying={player.isPlaying}
        currentTime={player.currentTime}
        duration={player.duration}
        shuffle={player.shuffle}
        repeat={player.repeat}
        onPlay={player.togglePlay}
        onPause={player.pause}
        onNext={player.next}
        onPrev={player.prev}
        onSeek={player.seek}
        onToggleShuffle={player.toggleShuffle}
        onToggleRepeat={player.toggleRepeat}
        onClose={player.closePlayer}
        onTrackEnd={handleTrackEnd}
      />

      {/* The Studio (Admin) */}
      <Studio
        isOpen={isStudioOpen}
        onClose={closeStudio}
        albums={albums}
        lyrics={lyrics}
        onAlbumsChange={handleAlbumsChange}
        onLyricsChange={handleLyricsChange}
      />

      {/* Subtle grain texture across entire site */}
      <div className="grain" />
    </div>
  );
}

// Root wrapper with PlayerProvider
export default function DimitriGeierPage() {
  return (
    <PlayerProvider>
      <DimitriGeierPortfolio />
    </PlayerProvider>
  );
}
