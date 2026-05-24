import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { number: "250", suffix: "%", label: "Avg. Conversion Lift", desc: "Our product visuals are mathematically designed to convert and sell." },
  { number: "12", suffix: "M+", label: "Views Across Campaigns", desc: "We engineer attention for maximum scale and predictable virality." },
  { number: "4.8", suffix: "x", label: "Average ROAS", desc: "Exceptional return on ad spend across our D2C client base." },
  { number: "8", suffix: "Yrs", label: "Industry Dominance", desc: "Defining the pinnacle of luxury commerce aesthetics since 2018." },
];

export const StatsBanner = () => {
  return (
    <section className="relative w-full py-24 bg-emerald-950 border-y border-gold/10 overflow-hidden">
       {/* Background flares */}
       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,160,68,0.1),transparent_50%)] z-0 pointer-events-none" />
       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.05),transparent_50%)] z-0 pointer-events-none" />
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="flex flex-col border-l border-gold/20 pl-6 hover:border-gold transition-colors duration-500 scroll-fade-up-view"
              >
                <div className="flex items-baseline mb-3">
                   <span className="font-serif text-5xl md:text-6xl lg:text-7xl text-ivory drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">{stat.number}</span>
                   <span className="text-gold text-2xl md:text-3xl lg:text-4xl font-bold ml-1">{stat.suffix}</span>
                </div>
                <h4 className="text-gold font-sans font-bold text-xs md:text-sm tracking-widest uppercase mb-3">{stat.label}</h4>
                <p className="text-ivory/60 text-xs md:text-sm leading-relaxed max-w-[250px]">{stat.desc}</p>
              </motion.div>
            ))}
         </div>
       </div>
    </section>
  );
};
