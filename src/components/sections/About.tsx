import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { SectionLabel } from '../ui/Shared';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-black relative overflow-hidden border-b border-brand-steel">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7"
        >
          <SectionLabel>Core Philosophy</SectionLabel>
          <h2 className="text-4xl md:text-8xl lg:text-9xl mb-8 md:mb-12 italic tracking-tighter uppercase font-black">
            The standard of <br/><span className="text-brand-red">Energy.</span>
          </h2>
          <div className="space-y-6 md:space-y-8 text-white/60 text-base md:text-xl leading-relaxed italic font-sans">
            <p>
              Located in the heart of I-8 Markaz, Islamabad, Active Gym isn't just a place to sweat—it's a high-performance lab built on raw energy.
            </p>
            <p>
              Our space is designed for those who take their fitness seriously. With industrial aesthetics, world-class equipment, and 24-hour access, we remove all excuses.
            </p>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="lg:col-span-5 bg-brand-steel p-6 sm:p-12 border border-white/10 w-full"
        >
          <SectionLabel>Live Unit Status</SectionLabel>
          <div className="space-y-6">
            {[
              { label: 'Strength Training', status: 'Active' },
              { label: 'Combat Sports Zone', status: 'Active' },
              { label: 'Olympic Power Racks', status: 'Active' },
              { label: 'Cardio Lab', status: 'Active' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-base md:text-xl font-display uppercase italic font-black">{item.label}</span>
                <div className="w-2 h-2 bg-brand-red rounded-full shadow-[0_0_8px_rgba(214,0,0,0.8)] animate-pulse"></div>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-brand-black p-6 border border-white/5">
            <div className="text-[10px] text-brand-red font-black mb-2 tracking-[0.2em] italic uppercase whitespace-nowrap">Est. Global Rating</div>
            <div className="flex items-end gap-2">
              <span className="text-4xl md:text-5xl font-display leading-none font-black">4.2</span>
              <div className="flex text-brand-red mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < 4 ? "currentColor" : "none"} 
                    stroke="currentColor" 
                  />
                ))}
              </div>
            </div>
            <div className="text-[10px] text-white/30 uppercase tracking-[0.1em] mt-2 italic font-black">313 Verified Reviews</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
