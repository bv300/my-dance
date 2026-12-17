'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-brand-surface relative overflow-hidden">
      {/* Subtle Texture */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #3b5703 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="container-base relative z-10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative Blobs */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

            <div className="relative z-10 w-full max-w-md mx-auto aspect-[3/4]">
              {/* Offset Golden Frame */}
              <div className="absolute inset-0 border border-brand-accent rounded-t-[200px] rounded-b-[40px] translate-x-4 translate-y-4 pointer-events-none"></div>
              
              {/* Main Image Frame (Arched Window) */}
              <div className="absolute inset-0 rounded-t-[200px] rounded-b-[40px] overflow-hidden shadow-2xl border-4 border-white bg-white z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://media.raihsuite.com/RS0016/web/about-image.png" 
                  alt="About Brihathi Natyakalpa" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-dark/5 mix-blend-overlay pointer-events-none"></div>
              </div>

              {/* Decorative Element */}
              <div className="absolute top-10 right-0 translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-brand-accent/50 rounded-full z-0 pointer-events-none animate-[spin_30s_linear_infinite] border-dashed border-2 hidden md:block"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 left-4 md:bottom-12 md:-left-12 bg-white/95 backdrop-blur-md py-3 px-4 md:py-4 md:px-6 rounded-2xl shadow-xl max-w-[200px] md:max-w-[220px] border border-white/50 z-30 flex items-center gap-3 md:gap-4 group">
              <div className="w-12 h-12 bg-brand text-white rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-800 text-sm font-semibold leading-tight">Global Reach</p>
                <p className="text-gray-500 text-xs mt-1">Online & Offline Instruction</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[2px] bg-brand-accent"></div>
              <span className="text-brand font-semibold uppercase tracking-widest text-sm">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6 leading-tight">
              Premier Dance <br /> Education
            </h2>
            <div className="space-y-6 text-gray-600 mb-8">
              <p className="text-lg leading-relaxed">
                At BRIHATHI NATYAKALPA, we provide exceptional dance education and training services, dedicated to preserving and propagating the rich heritage of Indian classical dance.
              </p>
              <p className="leading-relaxed">
                We specialize in conducting comprehensive classes, interactive workshops, and structured courses in both <strong>Bharatanatyam</strong> and <strong>Kuchipudi</strong>. Our curriculum is thoughtfully designed to cater to students of all levels, from beginners taking their first steps to advanced dancers perfecting their craft.
              </p>
              <p className="leading-relaxed">
                Understanding the modern world, we offer flexible learning paths providing both <strong>online and offline dance instruction</strong>. Whether you join us in the studio or from across the globe, our commitment to artistic excellence remains unwavering.
              </p>
            </div>
            <a 
              href="#programs" 
              className="inline-flex items-center text-brand font-semibold hover:text-brand-light transition-colors group"
            >
              Explore Our Programs
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
