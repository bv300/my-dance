'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen md:h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-28 lg:pt-32">
      {/* Background Image/Gradient */}
      <div className="absolute inset-0 z-0 bg-brand-dark">
        <div
          className="absolute inset-0 opacity-40 bg-contain bg-no-repeat bg-top lg:bg-center mix-blend-overlay"
          style={{ backgroundImage: 'url("https://media.raihsuite.com/RS0016/web/brihathi-hero-img.png")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50" />
      </div>

      <div className="relative z-10 container-base px-4 flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 md:gap-12 w-full h-full pb-20 md:pb-0">

        {/* Left Content */}
        <div className="w-full md:w-1/2 lg:w-7/12 xl:w-3/5 flex flex-col items-center md:items-start text-center md:text-left relative z-20 order-1">
          {/* Decorative Rotating Mandala */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="absolute left-1/2 md:left-1/4 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] opacity-10 pointer-events-none mix-blend-overlay"
          >
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-brand-accent stroke-[3] stroke-linecap-round stroke-linejoin-round">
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-brand-accent uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-semibold relative inline-block pl-6"
          >
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-brand-accent"></span>
            BRIHATHI NATYAKALPA
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative inline-block mb-10"
          >
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-accent/50 -translate-x-2 -translate-y-2 rounded-tl-xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-accent/50 translate-x-2 translate-y-2 rounded-br-xl"></div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-serif text-white leading-tight whitespace-normal">
              Embrace the Grace <span className="italic text-brand-accent">& Elegance</span> of <br className="hidden sm:block" />
              Classical Dance
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a
              href="#programs"
              className="inline-block bg-brand hover:bg-brand-light text-white px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
            >
              Explore Programs
            </a>
          </motion.div>
        </div>

        {/* Right Content - New Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="w-full md:w-1/2 lg:w-5/12 xl:w-2/5 flex justify-center md:justify-end relative z-10 order-2 mt-8 md:mt-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://media.raihsuite.com/RS0016/web/bharathnatyam.png"
            alt="Bharatanatyam Dancer"
            className="w-auto max-w-full md:max-w-none h-[40vh] md:h-[60vh] lg:h-[80vh] xl:h-[90vh] object-contain object-bottom filter drop-shadow-2xl md:translate-y-4"
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center text-white z-30"
      >
        <span className="text-xs uppercase tracking-widest mb-2 opacity-70">Scroll Down</span>
        <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-brand-accent absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
