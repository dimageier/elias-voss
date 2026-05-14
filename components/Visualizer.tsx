"use client";

import { cn } from "@/lib/utils";

interface VisualizerProps {
  isPlaying: boolean;
  className?: string;
  barCount?: number;
}

export function Visualizer({ isPlaying, className, barCount = 12 }: VisualizerProps) {
  return (
    <div className={cn("visualizer", className)}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className={cn("bar", isPlaying && "playing")}
          style={{
            height: isPlaying ? `${Math.random() * 38 + 8}px` : "6px",
            animationDelay: `${(i % 5) * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}
