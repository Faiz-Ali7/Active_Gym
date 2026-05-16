import React from 'react';
import { motion } from 'motion/react';

export const GrainOverlay = () => (
  <div className="grain-overlay" aria-hidden="true" />
);

export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="section-label inline-block">
    {children}
  </span>
);

export const MarqueeStrip = () => {
  return (
    <div className="py-6 bg-[#151515] overflow-hidden relative border-y border-brand-steel">
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-16 items-center"
        >
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-white/30 shrink-0">
              <div className="w-2 h-2 bg-brand-red rounded-full"></div>
              {['No Excuses', 'Peak Performance', 'I-8 Markaz Unit', 'Raw Power', 'Elite Standards', 'Train Hard'][i % 6]}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
