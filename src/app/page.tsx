import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FounderSection from '@/components/FounderSection';
import ProgramsSection from '@/components/ProgramsSection';
import QuoteSection from '@/components/QuoteSection';
import ContactSection from '@/components/ContactSection';
import DecorativeBorder from '@/components/DecorativeBorder';

export default function Home() {
  return (
    <>
      <HeroSection />
      <DecorativeBorder className="text-brand-accent/40 bg-brand-dark" />
      <QuoteSection />
      <AboutSection />
      <FounderSection />
      <ProgramsSection />
      <DecorativeBorder className="text-brand-accent/40 bg-brand-dark" />
      <ContactSection />
    </>
  );
}