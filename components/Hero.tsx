"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Vinyl } from "./Vinyl";

interface HeroProps {
  onScrollToAbout: () => void;
}

export function Hero({ onScrollToAbout }: HeroProps) {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background Layers */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      {/* Deep subtle gradient wash */}
      <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_0.6px,transparent_1px)] bg-[length:5px_5px] opacity-40" />
      
      {/* Animated Light Rays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="light-ray" style={{ left: "18%", animationDelay: "-8s" }} />
        <div className="light-ray" style={{ left: "34%", animationDelay: "-21s", opacity: 0.6 }} />
        <div className="light-ray" style={{ left: "61%", animationDelay: "-33s" }} />
        <div className="light-ray" style={{ left: "77%", animationDelay: "-14s", opacity: 0.55 }} />
      </div>

      {/* Floating Particles / Gold Dust */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-[#C9A962] rounded-full"
            style={{
              left: `${15 + (i % 8) * 9}%`,
              top: `${20 + Math.floor(i / 3) * 13}%`,
            }}
            animate={{
              y: [0, -28, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: 5.5 + (i % 4),
              repeat: Infinity,
              delay: i * 0.16,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="mb-4 text-[11px] tracking-[5px] text-[#C9A962]">URANTIAN BEATS • 2026</div>
        
        <h1 className="font-display text-[78px] md:text-[108px] leading-[0.92] tracking-[-5.5px] text-[#FAFAFA] mb-6">
          DIMITRI GEIER
        </h1>
        
        <p className="max-w-[620px] mx-auto text-[17px] md:text-[19px] text-[#C3B8A3] font-light tracking-[-0.2px] leading-tight mb-14">
          AI-generated sonic architectures. Music, lyrics, and visuals born from the infinite.
        </p>

        {/* Decorative Vinyl */}
        <div className="flex justify-center mb-14">
          <Vinyl size={178} isRotating={true} rotationSpeed={42} />
        </div>
      </div>

      {/* Scroll Prompt */}
      <button 
        onClick={onScrollToAbout}
        className="scroll-prompt absolute bottom-14 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
      >
        <div className="text-[10px] tracking-[3px] text-[#777] mb-2.5">SCROLL TO EXPLORE</div>
        <div className="arrow mx-auto" />
      </button>

      {/* Grain overlay */}
      <div className="grain" />
    </section>
  );
}
