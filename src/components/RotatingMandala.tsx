'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function RotatingMandala() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to a rotation angle
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div 
        style={{ rotate }}
        className="absolute top-1/4 -left-1/4 w-1/2 opacity-20 mix-blend-overlay"
      >
        {/* Intricate SVG Mandala */}
        <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-brand-accent drop-shadow-2xl">
          {/* Base Circle */}
          <circle cx="250" cy="250" r="240" stroke="currentColor" strokeWidth="4" />
          <circle cx="250" cy="250" r="230" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" />
          
          {/* Inner Petals Level 1 */}
          <path d="M 250 50 C 280 150 220 150 250 250 C 280 150 350 220 250 50 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          <path d="M 250 450 C 220 350 280 350 250 250 C 220 350 150 280 250 450 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          <path d="M 50 250 C 150 220 150 280 250 250 C 150 220 280 150 50 250 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          <path d="M 450 250 C 350 280 350 220 250 250 C 350 280 220 350 450 250 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          
          {/* Diagonal Petals */}
          <path d="M 108 108 C 178 178 148 218 250 250 C 178 178 218 148 108 108 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          <path d="M 392 392 C 322 322 352 282 250 250 C 322 322 282 352 392 392 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          <path d="M 392 108 C 322 178 352 218 250 250 C 322 178 282 148 392 108 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
          <path d="M 108 392 C 178 322 148 282 250 250 C 178 322 218 352 108 392 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />

          {/* Intricate center */}
          <circle cx="250" cy="250" r="100" stroke="currentColor" strokeWidth="2" />
          <circle cx="250" cy="250" r="80" stroke="currentColor" strokeWidth="4" />
          <circle cx="250" cy="250" r="60" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M 250 170 L 265 235 L 330 250 L 265 265 L 250 330 L 235 265 L 170 250 L 235 235 Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
          <svg viewBox="0 0 100 100" x="200" y="200" width="100" height="100" fill="none" stroke="currentColor" className="text-brand-accent stroke-[3] stroke-linecap-round stroke-linejoin-round">
        <path d="M 50 46 Q 32 25 50 5 Q 68 25 50 46 Z" />
        <path d="M 50 54 Q 32 75 50 95 Q 68 75 50 54 Z" />
        <path d="M 46 50 Q 25 32 5 50 Q 25 68 46 50 Z" />
        <path d="M 54 50 Q 75 32 95 50 Q 75 68 54 50 Z" />
        <circle cx="28" cy="28" r="4" />
        <circle cx="72" cy="28" r="4" />
        <circle cx="28" cy="72" r="4" />
        <circle cx="72" cy="72" r="4" />
      </svg>
          <circle cx="101" cy="101" r="10" fill="currentColor" />
          <circle cx="399" cy="399" r="10" fill="currentColor" />
          <circle cx="399" cy="101" r="10" fill="currentColor" />
          <circle cx="101" cy="399" r="10" fill="currentColor" />
        </svg>
      </motion.div>
    </div>
  );
}
