"use client";

import { useState } from "react";
import { Menu, X, Lock } from "lucide-react";

interface NavbarProps {
  onNavigate: (id: string) => void;
  onOpenStudio: () => void;
}

export function Navbar({ onNavigate, onOpenStudio }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "About", id: "about" },
    { label: "Discography", id: "discography" },
    { label: "Music", id: "music" },
    { label: "Lyrics", id: "lyrics" },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-20">
        {/* Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display text-[21px] tracking-[-0.5px] text-[#FAFAFA] hover:text-[#00F0FF] transition-colors"
        >
          DIMITRI GEIER
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-9 text-sm tracking-[0.5px]">
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="gold-link text-[#B3B3B3] hover:text-[#F4F4F4]"
            >
              {item.label}
            </button>
          ))}
          <a 
            href="https://music.apple.com/us/artist/dimitri-geier/1879197040" 
            target="_blank" 
            rel="noopener noreferrer"
            className="gold-link text-[#C9A962] hover:text-[#D4B87A] flex items-center gap-1 text-xs tracking-[1px] uppercase"
          >
            Apple Music ↗
          </a>
        </div>

        {/* Studio Button + Mobile Menu */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenStudio}
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-[#C9A962]/40 hover:border-[#C9A962] text-[#C9A962] text-xs tracking-[1.5px] transition-all"
          >
            <Lock size={14} /> ENTER STUDIO
          </button>
          <button 
            onClick={() => setMobileOpen(!mobileOpen)} 
            className="md:hidden p-2 text-[#A3A3A3]"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050505]/95 px-6 py-8 space-y-6 text-sm">
          {navItems.map(item => (
            <button key={item.id} onClick={() => handleNav(item.id)} className="block text-left w-full py-1 text-[#EDEDED]">
              {item.label}
            </button>
          ))}
          <a 
            href="https://music.apple.com/us/artist/dimitri-geier/1879197040" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block text-[#C9A962] pt-2"
          >
            APPLE MUSIC ↗
          </a>
          <button 
            onClick={() => { onOpenStudio(); setMobileOpen(false); }} 
            className="flex items-center gap-2 text-[#C9A962] pt-3 border-t border-white/10"
          >
            <Lock size={15} /> ENTER THE STUDIO
          </button>
        </div>
      )}
    </nav>
  );
}
