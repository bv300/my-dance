'use client';

import { motion } from 'framer-motion';

export default function QuoteSection() {
  return (
    <section className="py-24 bg-brand-surface relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-brand-accent"></div>
      
      <div className="container-base relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-serif text-brand-accent/5 pointer-events-none leading-none select-none">
          &quot;
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="mb-8 text-brand-light opacity-50">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-brand-dark leading-relaxed mb-8 italic">
            &quot;The dancer is at once the sculptor, sculpting and structuring space, in forms both graceful and powerful. She is the painter, adding tints and hues to a line drawing, bringing it to life.&quot;
          </h3>
          
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-brand-accent"></div>
            <p className="font-semibold text-brand tracking-widest uppercase text-sm">Alarmel Valli</p>
            <div className="w-8 h-px bg-brand-accent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
