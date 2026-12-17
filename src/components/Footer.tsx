import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 relative overflow-hidden">
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="container-base relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://media.raihsuite.com/RS0016/web/brihathi-natyakalpa-logo.png" alt="Brihathi Logo" className="h-10 md:h-12 w-auto mb-4" />
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Dance education and training services, conducting classes, workshops and courses in Indian classical dance, particularly Bharatanatyam and Kuchipudi.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/deva.__._._?igsi=ZDNlZDc0MzIxNw%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-brand-accent transition-colors flex items-center justify-center p-2 rounded-full bg-white/5 hover:bg-white/10"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a 
                href="https://www.facebook.com/groups/1237543999730472/user/100015107921809/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-brand-accent transition-colors flex items-center justify-center p-2 rounded-full bg-white/5 hover:bg-white/10"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a 
                href="https://www.youtube.com/channel/UCuR5ZP4XcJgXvlGwEvswLeg" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-brand-accent transition-colors flex items-center justify-center p-2 rounded-full bg-white/5 hover:bg-white/10"
                aria-label="YouTube"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-4 text-brand-accent">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm">Home</Link></li>
              <li><Link href="#about" className="text-gray-300 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><span className="text-gray-300 text-sm cursor-default">Programs</span></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-4 text-brand-accent">Programs</h3>
            <ul className="space-y-2">
              <li><Link href="#bharatanatyam" className="text-gray-300 hover:text-white transition-colors text-sm">Bharatanatyam</Link></li>
              <li><Link href="#kuchipudi" className="text-gray-300 hover:text-white transition-colors text-sm">Kuchipudi</Link></li>
              <li><Link href="#workshops" className="text-gray-300 hover:text-white transition-colors text-sm">Workshops</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-lg font-serif font-semibold mb-4 text-brand-accent">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="text-brand-accent mr-2 mt-0.5 min-w-[18px]" />
                <span className="text-gray-300 text-sm">Jayabhavan, Cumbummettu P.O,<br />Karunapuram, Idukki,<br />Kerala 685551</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-brand-accent mr-2 min-w-[18px]" />
                <span className="text-gray-300 text-sm">+91 79023 68074</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-brand-accent mr-2 min-w-[18px]" />
                <span className="text-gray-300 text-sm">devamanohari84@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-gray-400 text-xs">
            <span>&copy; {new Date().getFullYear()} BRIHATHI NATYAKALPA. All rights reserved.</span>
            <span className="hidden md:inline text-gray-600">|</span>
            <div className="flex items-center gap-1">
              Designed and developed by <a href="https://www.raihsoft.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity ml-1 flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://media.raihsuite.com/RS0013/raihsoft-logo-light.PNG" alt="Raihsoft" className="h-4 w-auto" />
              </a>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <Link href="#" className="text-gray-400 hover:text-white text-xs">Privacy Policy</Link>
            <Link href="#" className="text-gray-400 hover:text-white text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
