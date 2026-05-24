import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QuoteModal } from '../ui/QuoteModal';
import { FadeUp } from '../ui/FadeUp';
import { Magnetic } from '../ui/Magnetic';
import { TextReveal } from '../ui/TextReveal';

export const CTABanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden flex items-center justify-center min-h-[80vh] bg-emerald-950 border-t border-gold/10">
      {/* Background Cinematic Image & Gradient */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img 
          alt="Cinematic Background" 
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKzee9vP_syEgHofjMAknz_-kVISTAlfqOLFNVaZ2ZlN-sMhsRWuYCdP9GemLmi4TdnQ1Ve6SyPlRF5cuaV8bFEHm5zkdOvb91lUa24fvP89nZ0QZOID5u1F1ALvnSsahI6yyYQmCm2NE0neEo4EqgTPTZ9tJOIcaQekKXc_91aAPRC41GEfq0Jpu2TVe1bx6QLwviqPqVTidS0Fzqwhta2bWsDUJ2DWVmpYfcl5VbEax0kGLk5Y78owIypadP4TDhDzyBbQKS3rw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/60 to-emerald-950/80" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-12 leading-[1.1] text-ivory tracking-tight max-w-4xl mx-auto">
          Ready to change the<br />
          <span className="italic text-gold drop-shadow-[0_0_20px_rgba(197,160,68,0.35)] block mt-3">
            narrative?
          </span>
        </h2>
          
        <FadeUp delay={0.4} yOffset={40} duration={1}>
          <p className="font-sans text-base md:text-lg text-ivory/60 mb-16 max-w-xl mx-auto leading-relaxed">
            Limited slots are available for Q4 production. Book your creative consultation today to secure your brand's presence.
          </p>
        </FadeUp>

        <FadeUp delay={0.6} yOffset={40} duration={1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Magnetic intensity={0.2} tolerance={40}>
              <motion.button
                onClick={() => setIsModalOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-12 py-5 overflow-hidden bg-gold-gradient font-sans font-bold text-xs tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_10px_30px_rgba(197,160,68,0.25)] hover:shadow-[0_10px_40px_rgba(197,160,68,0.45)] text-emerald-950 rounded-[2px]"
              >
                {/* Internal Shimmer Sweep */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                <span className="relative z-10">Start Your Project</span>
              </motion.button>
            </Magnetic>

            <Magnetic intensity={0.2} tolerance={40}>
              <motion.a
                href="#showreel"
                whileHover={{ scale: 1.05, color: '#C5A044' }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 text-ivory font-sans font-bold text-xs tracking-[0.2em] uppercase transition-all duration-500 flex items-center gap-3 border-b border-transparent hover:border-gold"
              >
                <span>Our Full Reel →</span>
              </motion.a>
            </Magnetic>
          </div>
        </FadeUp>
      </div>

      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
