import { motion } from 'motion/react';
import { SectionLabel } from '../ui/Shared';

export const Membership = () => {
  const plans = [
    { name: 'Basic Tier', price: '4,500', features: ['Gym Access', 'Locker Room', '24/7 Entry', 'No Joining Fee'] },
    { name: 'Standard Unit', price: '7,500', features: ['All Basic Features', 'Group Sessions', '1x Trainer Intro', 'Basic Nutrition Plan'], popular: true },
    { name: 'Elite Protocol', price: '12,000', features: ['All Standard Features', 'Personal Trainer', 'Dietician Support', 'Protein Bar Discount'] },
  ];

  return (
    <section id="membership" className="py-24 bg-brand-black relative border-b border-brand-steel">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <SectionLabel>Pricing Structure</SectionLabel>
        <h2 className="text-4xl md:text-8xl mb-4 italic tracking-tighter font-black uppercase">Access <span className="text-brand-red">Passes</span></h2>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-1">
        {plans.map((plan, i) => (
          <motion.div 
            key={i}
            className={`border ${plan.popular ? 'border-brand-red z-10' : 'border-brand-steel'} bg-[#111] p-8 md:p-10 flex flex-col h-full relative`}
          >
            {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-red text-[10px] font-black px-4 py-1 tracking-[0.2em] italic text-white uppercase whitespace-nowrap">Most Selected</div>}
            <div className="text-xl md:text-3xl font-black mb-2 italic tracking-tight uppercase">{plan.name}</div>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-xs md:text-sm text-white/30 font-black uppercase">PKR</span>
              <span className="text-4xl md:text-6xl font-display tracking-tighter font-black">{plan.price}</span>
              <span className="text-xs md:text-sm text-white/30 font-black uppercase">/Mo</span>
            </div>
            <div className="flex-grow">
              <ul className="space-y-4 mb-12">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-xs md:text-sm text-white/50 uppercase font-black tracking-wide">
                    <div className="w-1.5 h-1.5 bg-brand-red"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <button className={`w-full py-5 font-black uppercase tracking-[0.2em] italic text-sm transition-all border-2 ${plan.popular ? 'bg-brand-red border-brand-red text-white hover:bg-white hover:border-white hover:text-brand-black' : 'border-white text-white hover:bg-white hover:text-brand-black'}`}>
              Commit Now
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    { 
      text: "Machines are elite grade. The atmosphere at peak hours is raw energy. If you want to lift heavy, this is the spot in Islamabad.",
      author: "Hassan Malik",
      tag: "Powerlifter"
    },
    { 
      text: "Combat zone is properly managed. Trainers aren't just staff, they're practitioners. The industrial vibe keeps me focused.",
      author: "Zainab Rashid",
      tag: "Boxing Member"
    },
    { 
      text: "Open 24/7 is a game changer for my schedule. Clean, functional, and zero fluff. Best gym experience in I-8.",
      author: "Omar Sultan",
      tag: "Night Crew"
    }
  ];

  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <SectionLabel>Member Debrief</SectionLabel>
        <h2 className="text-4xl md:text-8xl italic tracking-tighter mb-16 uppercase font-black">Iron <span className="text-brand-red">Testimony</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-1">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-brand-steel p-8 md:p-12 border border-white/5 flex flex-col justify-between h-full">
              <div className="mb-12">
                <div className="flex gap-1 mb-6 md:mb-8">
                  {[...Array(5)].map((_, j) => <div key={j} className="w-4 h-1 bg-brand-red"></div>)}
                </div>
                <p className="text-lg md:text-2xl text-white/80 italic font-black leading-tight tracking-tight">"{rev.text}"</p>
              </div>
              <div>
                <div className="text-sm font-black uppercase tracking-widest italic">{rev.author}</div>
                <div className="text-[10px] text-brand-red font-black uppercase tracking-[0.2em] mt-1 italic">{rev.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
