import { motion } from 'motion/react';
import { SectionLabel } from '../ui/Shared';

export const Facilities = () => {
  const items = [
    { title: 'Free Weights', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa29617?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Cardio Lab', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Combat Zone', img: 'https://images.unsplash.com/photo-1599058917232-d750c1830028?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Strength Unit', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Recovery Lab', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200' },
  ];

  return (
    <section id="facilities" className="py-24 bg-brand-black border-b border-brand-steel">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <SectionLabel>Inventory & Spaces</SectionLabel>
          <h2 className="text-4xl md:text-8xl lg:text-9xl uppercase leading-[0.8] tracking-tighter italic font-black">
            Elite <br/><span className="text-brand-red">Facilities</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 px-1">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden bg-brand-steel border border-white/5 
                ${i === 0 ? 'md:col-span-8' : 'md:col-span-4'} 
              `}
            >
              <div className="aspect-[16/9] md:aspect-square lg:aspect-video relative overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-brand-black/10 transition-all duration-500"></div>
                <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8">
                  <h3 className="text-2xl md:text-3xl lg:text-5xl uppercase tracking-tighter italic font-black">{item.title}</h3>
                  <div className="w-12 group-hover:w-full h-[2px] bg-brand-red transition-all duration-700 mt-2"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
