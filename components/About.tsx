"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 pt-12 pb-24">
      <div className="section-title mb-3">CHAPTER I</div>
      <h2 className="display tracking-[-2.4px] mb-14">About the Artist</h2>

      <div className="grid md:grid-cols-12 gap-x-9 gap-y-10 items-start">
        {/* Portrait */}
        <div className="md:col-span-5">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/4.65] shadow-2xl border border-[#1f1f1f]">
            <img 
              src="https://picsum.photos/id/1005/1200/1400" 
              alt="Elias Voss" 
              className="w-full h-full object-cover grayscale-[0.15]" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/75" />
            <div className="absolute bottom-8 left-8 right-8 text-xs tracking-[3px] text-[#C9A962]">ELIAS VOSS — 2025</div>
          </div>
        </div>

        {/* Bio Text */}
        <div className="md:col-span-7 text-[#D4D4D4] text-[15.2px] leading-[1.78] tracking-[-0.1px]">
          <p className="mb-7">
            Elias Voss moves through the world like a shadow across candlelight. A composer, pianist, and sonic architect, his work occupies the delicate threshold between the sacred and the profane.
          </p>
          <p className="mb-7">
            With a voice that seems to emerge from centuries past and a piano touch both thunderous and tender, Voss has carved a singular path through contemporary music. His recordings—often captured in cathedrals, abandoned factories, and moonlit studios—resist easy categorization. They are at once intimate confessions and vast, cinematic landscapes.
          </p>
          <p>
            His music does not demand attention. It rewards those willing to slow down, to listen in the spaces where the notes have already faded.
          </p>

          <div className="mt-10 pt-6 border-t border-[#222] text-xs text-[#777] tracking-[1px]">
            “I do not write music to be heard. I write so that something forgotten might be remembered.”
          </div>
        </div>
      </div>
    </section>
  );
}
