'use client';

import { motion } from 'framer-motion';

import RotatingMandala from './RotatingMandala';

const programs = [
  {
    title: 'Bharatanatyam',
    description: 'A pre-eminent Indian classical dance form originating in Tamil Nadu, known for its fixed upper torso, legs bent or knees flexed out combined with spectacular footwork.',
    image: 'https://media.raihsuite.com/RS0016/web/programs/program-bharathanatyam.png',
    link: '#bharatanatyam'
  },
  {
    title: 'Kuchipudi',
    description: 'A major Indian classical dance form from Andhra Pradesh, characterized by its brisk movements, expressive storytelling, and the unique Tarangam.',
    image: 'https://media.raihsuite.com/RS0016/web/programs/program-kuchippudi.png',
    link: '#kuchipudi'
  },
  {
    title: 'Workshops & Courses',
    description: 'Intensive short-term workshops and structured certification courses designed to deep-dive into specific aspects of classical dance and expression.',
    image: 'https://media.raihsuite.com/RS0016/web/programs/program-workshop.png',
    link: '#workshops'
  },
  {
    title: 'Online Instruction',
    description: 'Flexible and comprehensive online dance classes that bring the studio experience to your home, available for global students of all levels.',
    image: 'https://media.raihsuite.com/RS0016/web/programs/program-online-instructions.png',
    link: '#online-instruction'
  },
  {
    title: 'Cultural Activities',
    description: 'We actively curate, choreograph, and conduct mesmerizing dance performances and cultural events to celebrate and propagate our heritage.',
    image: 'https://media.raihsuite.com/RS0016/web/programs/program-cultural-activities.png',
    link: '#cultural-activities'
  }
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-16 lg:py-24 bg-brand-dark relative">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-accent via-transparent to-transparent pointer-events-none"></div>
      
      {/* Scroll-animated Mandala */}
      <RotatingMandala />

      <div className="container-base relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-12 h-[2px] bg-brand-accent"></div>
            <span className="text-brand-accent font-semibold uppercase tracking-widest text-sm">Curriculum</span>
            <div className="w-12 h-[2px] bg-brand-accent"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white leading-tight"
          >
            Our Dance Programs
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
            >
              <div className="absolute inset-0 border border-white/0 group-hover:border-brand-accent/50 transition-colors duration-500 rounded-2xl z-20 m-4 pointer-events-none"></div>

              <img 
                src={program.image} 
                alt={program.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/50 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
                <h3 className="text-3xl font-serif text-brand-accent mb-3">{program.title}</h3>
                <p className="text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-4">
                  {program.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
