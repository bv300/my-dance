'use client';

import { motion } from 'framer-motion';


export default function FounderSection() {
  return (
    <section id="founder" className="py-16 lg:py-24 bg-white relative overflow-hidden">


      <div className="container-base">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-2/3 md:w-1/2 lg:w-1/3 xl:w-1/4 max-w-[280px] relative mx-auto lg:mx-0"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg relative z-10 border border-gray-100">
              <img 
                src="https://media.raihsuite.com/RS0016/web/Devamanohari.S" 
                alt="Devamanohari. S" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12 xl:w-1/2"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[2px] bg-brand-accent"></div>
              <span className="text-brand font-semibold uppercase tracking-widest text-sm">Founder & Director</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6 leading-tight">
              Devamanohari. S
            </h2>
            <div className="space-y-6 text-gray-600 mb-8">
              <p className="leading-relaxed">
                As the driving force behind BRIHATHI NATYAKALPA, Devamanohari. S has dedicated her life to the meticulous study and dissemination of Indian classical dance. With profound expertise in both Bharatanatyam and Kuchipudi, she continues to inspire the next generation of dancers.
              </p>
              <p className="leading-relaxed">
                Under her guidance, the institution not only provides rigorous technical instruction but also actively curates and conducts dance performances and cultural activities, deeply nurturing our timeless classical traditions.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
