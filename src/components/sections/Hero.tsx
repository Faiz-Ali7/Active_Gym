import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-brand-steel pt-24 md:pt-0">
      {/* Background with real gym vibe */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
          alt="Active Gym Industrial Environment"
          className="w-full h-full object-cover grayscale opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand-black/40 via-brand-black/80 to-brand-black"></div>
        <div className="absolute inset-0 industrial-grid opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center lg:text-left w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-[clamp(32px,12vw,160px)] md:text-[clamp(80px,15vw,180px)] font-black uppercase leading-[0.85] tracking-[-0.04em] italic mb-6 break-words">
            Build<br/>Strength.<br/>Build<br/><span className="text-brand-red">Discipline.</span>
          </h1>
          
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-end mt-8 md:mt-12">
            <p className="max-w-md mx-auto lg:mx-0 text-lg md:text-xl text-white/50 font-sans tracking-tight leading-relaxed italic">
              Premium equipment. High-intensity environment. Expert coaching. Active Gym I-8 is where the elite train in Islamabad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <button className="btn-primary w-full sm:w-auto">
                Join Protocol
              </button>
              <button className="btn-outline w-full sm:w-auto">
                View Plans
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
