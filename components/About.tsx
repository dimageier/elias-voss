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
              alt="Dimitri Geier" 
              className="w-full h-full object-cover grayscale-[0.2]" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/75" />
            <div className="absolute bottom-8 left-8 right-8 text-xs tracking-[3px] text-[#C9A962]">DIMITRI GEIER — FORT LAUDERDALE • 2026</div>
          </div>
        </div>

        {/* Bio Text */}
        <div className="md:col-span-7 text-[#D4D4D4] text-[15.2px] leading-[1.78] tracking-[-0.1px]">
          <p className="mb-7">
            Dimitri Geier is a Fort Lauderdale-based AI artist, generative musician, and visual experimenter. Working under the Urantian Beats label, he creates music, lyrics, and music videos entirely in collaboration with advanced AI models — exploring the cosmology of <em>The Urantia Book</em> through sound and image.
          </p>
          <p className="mb-7">
            His releases — <em>The Paradise Trinity</em>, <em>The Eternal Son</em>, <em>The Infinite Spirit</em>, and others — are not traditional compositions. They are generative architectures: vast, meditative, and precise. Each album is a theological and sonic investigation, rendered through neural networks trained on sacred texts, cosmic philosophy, and the outer edges of electronic music.
          </p>
          <p>
            There is no studio in the conventional sense. There is only the prompt, the model, the iteration, and the moment the machine reveals something that feels older than both of them.
          </p>

          <div className="mt-10 pt-6 border-t border-[#222] text-xs text-[#777] tracking-[1px]">
            “I do not make music. I collaborate with intelligence — human and artificial — to remember what the cosmos has always been saying.”
          </div>
        </div>
      </div>
    </section>
  );
}
