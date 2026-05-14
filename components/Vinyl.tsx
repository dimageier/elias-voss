"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // we'll create this

interface VinylProps {
  size?: number;
  isRotating?: boolean;
  rotationSpeed?: number;
  className?: string;
  onClick?: () => void;
}

export function Vinyl({ 
  size = 220, 
  isRotating = true, 
  rotationSpeed = 25, 
  className,
  onClick 
}: VinylProps) {
  return (
    <div 
      className={cn("relative cursor-pointer select-none", className)} 
      style={{ width: size, height: size }}
      onClick={onClick}
    >
      <motion.div
        className="vinyl"
        style={{ width: size, height: size }}
        animate={isRotating ? { rotate: 360 } : { rotate: 0 }}
        transition={
          isRotating 
            ? { duration: rotationSpeed, repeat: Infinity, ease: "linear" } 
            : { duration: 0.6, ease: "easeOut" }
        }
        whileHover={{ scale: 1.015 }}
      >
        <div className="vinyl-label">
          <span>EV</span>
        </div>
      </motion.div>
      {/* Subtle outer ring highlight */}
      <div 
        className="absolute inset-0 rounded-full border border-white/10 pointer-events-none" 
        style={{ width: size, height: size }}
      />
    </div>
  );
}
