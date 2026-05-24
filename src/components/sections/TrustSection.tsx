import React from 'react';
import { motion } from 'motion/react';
import { GoldDivider } from '../ui/Shared';
import { FadeUp } from '../ui/FadeUp';
import { TextReveal } from '../ui/TextReveal';

const metrics = [
  { value: '500+', label: 'Premium Shoots', suffix: '' },
  { value: '120+', label: 'Luxury Brands', suffix: '' },
  { value: '5M+', label: 'Social Reach', suffix: '' },
  { value: '98%', label: 'Retention Rate', suffix: '' },
];

const brands = [
  'SABYASACHI', 'FOREST ESSENTIALS', 'KAMA AYURVEDA', 'TITAN', 'BOMBAY SHIRT COMPANY', 'TATA CLIQ LUXURY', 'MANISH MALHOTRA', 'FABINDIA'
];

export const TrustSection = () => {
  return (
    <section className="py-24 px-6 relative border-y border-gold/10">
      <div className="absolute inset-0 ambient-gradient-mesh opacity-[0.15] z-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20 text-center md:text-left">
          {metrics.map((metric, i) => (
            <div key={metric.label}>
              <h3 className="font-serif text-5xl md:text-6xl text-gold mb-2">
                 <TextReveal delay={i * 0.1}>{metric.value}</TextReveal>
              </h3>
              <FadeUp delay={0.4 + (i * 0.1)} yOffset={10}>
                <p className="text-[10px] text-ivory/50 uppercase tracking-[0.3em] font-medium">{metric.label}</p>
              </FadeUp>
            </div>
          ))}
        </div>

        <FadeUp delay={0.5}>
          <GoldDivider className="mb-20" />
        </FadeUp>

        <FadeUp delay={0.6} className="text-center mb-10">
          <p className="text-[10px] text-gold/60 uppercase tracking-[0.4em] font-bold">
            Empowering India's Finest Brands
          </p>
        </FadeUp>

        <FadeUp delay={0.7} className="relative overflow-hidden w-full">
           <motion.div 
             animate={{ x: [0, -1000] }}
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             className="flex items-center gap-16 md:gap-24 whitespace-nowrap"
           >
             {[...brands, ...brands].map((brand, i) => (
               <div key={i} className="flex items-center gap-16 md:gap-24 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-700">
                 <span className="text-xl md:text-2xl font-serif text-ivory tracking-[0.3em] uppercase">
                   {brand}
                 </span>
                 <div className="w-2 h-2 rotate-45 bg-gold/20" />
               </div>
             ))}
            </motion.div>
            <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-emerald-990 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-emerald-990 to-transparent z-10 pointer-events-none" />
        </FadeUp>
      </div>
    </section>
  );
};
