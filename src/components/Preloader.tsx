'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading time to allow the animation to play out
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: "-100%", // Slide up like a curtain
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-dark overflow-hidden"
        >
          {/* Decorative rotating mandala behind the logo */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            className="absolute opacity-20"
          >
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] text-brand-accent stroke-[3] stroke-linecap-round stroke-linejoin-round">
              <path d="M 50 46 Q 32 25 50 5 Q 68 25 50 46 Z" />
              <path d="M 50 54 Q 32 75 50 95 Q 68 75 50 54 Z" />
              <path d="M 46 50 Q 25 32 5 50 Q 25 68 46 50 Z" />
              <path d="M 54 50 Q 75 32 95 50 Q 75 68 54 50 Z" />
              <circle cx="28" cy="28" r="4" />
              <circle cx="72" cy="28" r="4" />
              <circle cx="28" cy="72" r="4" />
              <circle cx="72" cy="72" r="4" />
            </svg>
          </motion.div>

          {/* Graceful breathing logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10"
          >
            <motion.img 
              animate={{ 
                scale: [1, 1.05, 1],
                filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              src="https://media.raihsuite.com/RS0016/brihathi-logo.png" 
              alt="Brihathi Natyakalpa Loading" 
              className="h-24 md:h-32 w-auto object-contain"
            />
          </motion.div>
          
        </motion.div>
      )}
    </AnimatePresence>
  );
}
