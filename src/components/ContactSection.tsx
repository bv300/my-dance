'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-surface rounded-l-[100px] pointer-events-none hidden lg:block"></div>
      
      <div className="container-base relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[2px] bg-brand-accent"></div>
              <span className="text-brand font-semibold uppercase tracking-widest text-sm">Get in Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6 leading-tight">
              Begin Your <br /> Dance Journey
            </h2>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Whether you are interested in joining our offline studio classes or participating in our global online sessions, we would love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full bg-brand-surface flex items-center justify-center text-brand flex-shrink-0 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <MapPin size={24} />
                </div>
                <div className="ml-6">
                  <h4 className="text-lg font-serif font-semibold text-brand-dark mb-1">Our Studio</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">Jayabhavan, Cumbummettu P.O,<br />Karunapuram, Idukki,<br />Kerala 685551</p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full bg-brand-surface flex items-center justify-center text-brand flex-shrink-0 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <Phone size={24} />
                </div>
                <div className="ml-6">
                  <h4 className="text-lg font-serif font-semibold text-brand-dark mb-1">Call Us</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">+91 79023 68074</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full bg-brand-surface flex items-center justify-center text-brand flex-shrink-0 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div className="ml-6">
                  <h4 className="text-lg font-serif font-semibold text-brand-dark mb-1">Email Us</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">devamanohari84@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-gray-100 relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-surface rounded-bl-[40px] rounded-tr-[40px] -z-10"></div>
              
              <h3 className="text-2xl font-serif text-brand-dark mb-8">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-white transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-white transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="interest" className="text-sm font-medium text-gray-700">Area of Interest</label>
                  <select 
                    id="interest" 
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-white transition-all duration-300 text-gray-600"
                  >
                    <option>Bharatanatyam (Offline)</option>
                    <option>Bharatanatyam (Online)</option>
                    <option>Kuchipudi (Offline)</option>
                    <option>Kuchipudi (Online)</option>
                    <option>Workshops & Events</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">Your Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:bg-white transition-all duration-300 resize-none"
                    placeholder="Enter your message..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full py-4 rounded-xl font-medium flex items-center justify-center transition-all duration-300 ${
                    isSubmitted 
                      ? 'bg-green-600 text-white' 
                      : 'bg-brand hover:bg-brand-light text-white shadow-lg hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center">Sending...</span>
                  ) : isSubmitted ? (
                    <span className="flex items-center">Message Sent Successfully!</span>
                  ) : (
                    <span className="flex items-center">
                      Send Message
                      <Send className="ml-2 w-5 h-5" />
                    </span>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
