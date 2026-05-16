import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Clock, ChevronRight, Zap } from 'lucide-react';
import { SectionLabel } from '../ui/Shared';

export const Gallery = () => {
  const galleryImgs = [
    'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1623874514711-0f321325f318?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <section className="py-24 bg-brand-black border-y border-brand-steel">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <SectionLabel>Visual Field</SectionLabel>
        <h2 className="text-4xl md:text-8xl italic tracking-tighter uppercase font-black">Raw <span className="text-brand-red">Environment.</span></h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 px-1">
        {galleryImgs.map((img, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`overflow-hidden bg-brand-steel group border border-white/5 aspect-square md:aspect-auto md:h-80`}
          >
            <img 
              src={img} 
              alt={`Active Gym Interior View ${i}`} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-12 mb-12">
             <SectionLabel>Connect Protocol</SectionLabel>
             <h2 className="text-4xl md:text-8xl lg:text-[10rem] uppercase leading-[0.8] tracking-tighter italic font-black">Get In<br/><span className="text-brand-red">Touch.</span></h2>
          </div>
          
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-10 md:space-y-12">
              <div className="flex gap-6 items-start">
                <MapPin className="text-brand-red shrink-0" size={32} />
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-2 italic">Operating Coordinates</div>
                  <div className="text-xl md:text-3xl font-black italic tracking-tight uppercase">2nd Floor, Galleria, I-8 Markaz</div>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <Phone className="text-brand-red shrink-0" size={32} />
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-2 italic">Intel Line</div>
                  <div className="text-xl md:text-3xl font-black italic tracking-tight uppercase">+92 313 5124599</div>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <Clock className="text-brand-red shrink-0" size={32} />
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-2 italic">Status</div>
                  <div className="text-xl md:text-3xl font-black italic tracking-tight uppercase">Always Active // 24/7</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="w-16 h-16 bg-brand-steel flex items-center justify-center hover:bg-brand-red transition-all border border-white/5">
                  <Icon size={24} />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-brand-steel p-8 md:p-12 border border-white/5">
             <h3 className="text-3xl md:text-4xl font-black uppercase mb-10 md:mb-12 italic tracking-tighter">Submit Admission</h3>
             <form className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
               <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <div>
                    <label className="block text-[10px] uppercase font-black tracking-[0.3em] mb-3 text-white/30 italic">Designation</label>
                    <input type="text" className="w-full bg-brand-black border-none px-6 py-4 focus:ring-2 focus:ring-brand-red transition-all outline-hidden text-white italic font-bold" placeholder="NAME" />
                </div>
                <div>
                    <label className="block text-[10px] uppercase font-black tracking-[0.3em] mb-3 text-white/30 italic">Signal</label>
                    <input type="tel" className="w-full bg-brand-black border-none px-6 py-4 focus:ring-2 focus:ring-brand-red transition-all outline-hidden text-white italic font-bold" placeholder="PHONE" />
                </div>
               </div>
               <div>
                  <label className="block text-[10px] uppercase font-black tracking-[0.3em] mb-3 text-white/30 italic">Objective</label>
                  <select className="w-full bg-brand-black border-none px-6 py-4 focus:ring-2 focus:ring-brand-red transition-all outline-hidden text-white appearance-none italic font-bold">
                    <option>STRENGTH TRAINING</option>
                    <option>PERSONAL PROTOCOL</option>
                    <option>COMBAT ARTS</option>
                  </select>
               </div>
               <button className="w-full py-5 md:py-6 bg-brand-red text-white font-black uppercase tracking-[0.2em] italic text-sm hover:bg-white hover:text-brand-black transition-all">
                 Initiate Transformation
               </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-24 bg-brand-black border-t border-brand-steel">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-brand-red flex items-center justify-center">
                <Zap className="text-white fill-current" size={24} />
              </div>
              <span className="font-display text-4xl tracking-tighter uppercase italic font-black">Active <span className="text-brand-red">Gym.</span></span>
            </div>
            <p className="max-w-md text-white/30 text-lg italic font-sans mb-12 leading-relaxed">
              The high-performance lab in the heart of Islamabad. Built for those who demand more from their strength, discipline, and environment.
            </p>
            <div className="flex flex-wrap gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic">
              <a href="#" className="hover:text-white transition-colors">Privacy Unit</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Combat</a>
              <a href="#" className="hover:text-white transition-colors">Coordinates</a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xl uppercase font-black mb-8 text-brand-red italic tracking-tight">Navigation</h4>
            <ul className="space-y-6 text-sm font-black uppercase tracking-widest text-white/40 italic">
              {['About Us', 'Facilities', 'Elite Training', 'Membership'].map(item => (
                <li key={item}><a href="#" className="hover:text-brand-red transition-colors">// {item}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xl uppercase font-black mb-8 text-white italic tracking-tight">Status Update</h4>
            <p className="text-xs text-white/30 mb-6 font-sans uppercase font-black tracking-widest italic">Join the elite list for field reports.</p>
            <div className="flex border-b-2 border-brand-red pb-2">
              <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent border-none px-0 py-3 text-sm w-full outline-hidden font-black italic text-white" />
              <button className="text-brand-red hover:text-white transition-colors" aria-label="Subscribe">
                <ChevronRight size={24} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <div className="text-[10px] uppercase tracking-[0.4em] font-black text-white/10 italic text-center md:text-left">
            © 2026 ACTIVE GYM I-8 MARKAZ. POWERED BY ENERGY.
          </div>
          <div className="flex gap-1">
             {[...Array(12)].map((_, i) => <div key={i} className="w-1 h-3 bg-white/5"></div>)}
          </div>
        </div>
      </div>
    </footer>
  );
};
