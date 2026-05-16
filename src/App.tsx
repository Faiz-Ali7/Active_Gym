import { GrainOverlay, MarqueeStrip } from './components/ui/Shared';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Facilities } from './components/sections/Facilities';
import { TrainingExperience } from './components/sections/Training';
import { Membership, Testimonials } from './components/sections/MembershipReview';
import { Gallery, Contact, Footer } from './components/sections/FooterContact';

export default function App() {
  return (
    <div className="relative industrial-grid min-h-screen overflow-x-hidden selection:bg-brand-red selection:text-white">
      <GrainOverlay />
      <Navbar />
      <main>
        <Hero />
        <About />
        <MarqueeStrip />
        <Facilities />
        <TrainingExperience />
        <Membership />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
