import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Zap } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Training', href: '#training' },
    { name: 'Membership', href: '#membership' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-brand-black/95 py-4 border-b border-white/10 backdrop-blur-md' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 md:gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-brand-red flex items-center justify-center transition-transform group-hover:scale-110">
              <Zap className="text-white fill-current" size={24} />
            </div>
            <span className="text-[7px] font-black uppercase tracking-[0.1em] mt-1 text-white/40 italic whitespace-nowrap">
              Estd 2024
            </span>
          </div>
          <span className="font-display text-2xl md:text-3xl tracking-tighter uppercase italic font-black leading-none">
            Active <span className="text-brand-red">Gym</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-brand-red transition-colors italic"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-white text-brand-black px-6 py-2 font-display uppercase tracking-widest text-sm font-black hover:bg-brand-red hover:text-white transition-all italic">
            Join Protocol
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-brand-black border-b border-white/10 overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-6 p-10 items-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className="text-3xl font-display uppercase italic tracking-tighter"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-5 bg-brand-red text-white font-black uppercase italic tracking-[0.2em]">
                Join Protocol
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
