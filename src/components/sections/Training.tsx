import { motion } from 'motion/react';
import { Clock, Dumbbell } from 'lucide-react';
import { SectionLabel } from '../ui/Shared';

export const TrainingExperience = () => {
  return (
    <section id="training" className="py-24 border-y border-brand-steel bg-brand-black/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <SectionLabel>Performance Intel</SectionLabel>
            <h2 className="text-4xl md:text-8xl italic tracking-tighter mb-12 md:mb-16 font-black uppercase">
              The Real <span className="text-brand-red">Experience.</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-12 md:gap-16">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-brand-red flex items-center justify-center">
                  <Clock className="text-white" size={32} strokeWidth={3} />
                </div>
                <h4 className="text-xl md:text-3xl font-black italic tracking-tight uppercase">Peak Metrics</h4>
                <p className="text-white/40 text-base md:text-lg leading-relaxed font-sans italic">
                  "Peak hours: 18:00 - 21:00. High energy, maximum load. If you seek focus, the 5 AM crew is for you."
                </p>
              </div>
              <div className="space-y-6">
                 <div className="w-16 h-16 bg-brand-red flex items-center justify-center">
                  <Dumbbell className="text-white" size={32} strokeWidth={3} />
                </div>
                <h4 className="text-xl md:text-3xl font-black italic tracking-tight uppercase">Iron Status</h4>
                <p className="text-white/40 text-base md:text-lg leading-relaxed font-sans italic">
                  "No 'Down' time. Our hardware is inspected precisely every 24 hours. Everything is ready for the weight."
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white text-brand-black p-6 sm:p-12 flex flex-col justify-between border-4 border-brand-red">
            <div>
              <div className="text-brand-black text-4xl mb-4 tracking-tighter uppercase font-black italic">PRO<br/>UNIT.</div>
              <div className="w-12 h-2 bg-brand-red mb-8"></div>
              <ul className="space-y-6 font-black uppercase tracking-widest text-[10px]">
                <li className="flex justify-between border-b border-black/10 pb-2 italic">
                  <span>Coaching Elite</span>
                  <span className="text-brand-red">Active</span>
                </li>
                <li className="flex justify-between border-b border-black/10 pb-2 italic">
                  <span>Macros Lab</span>
                  <span className="text-brand-red">Active</span>
                </li>
                <li className="flex justify-between border-b border-black/10 pb-2 italic">
                  <span>Correction</span>
                  <span className="text-brand-red">Strict</span>
                </li>
              </ul>
            </div>
            <button className="w-full py-5 bg-brand-black text-white font-black uppercase tracking-[0.2em] italic text-sm hover:bg-brand-red transition-all mt-10">
              Book Protocol
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
