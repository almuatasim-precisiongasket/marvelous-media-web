import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'motion/react';
import { Logo } from './Logo';

export const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [displayCount, setDisplayCount] = useState(0);
  
  const count = useMotionValue(0);
  const widthTransform = useTransform(count, (v) => `${Math.round(v)}%`);

  useEffect(() => {
    // Easing count from 0 to 100
    const controls = animate(count, 100, {
      duration: 2.8,
      ease: [0.76, 0, 0.24, 1], // Cinematic ease in-out
      onUpdate: (value) => {
        setDisplayCount(Math.round(value));
      }
    });
    
    controls.then(() => {
      setTimeout(() => setIsVisible(false), 600); // Elegant wait at 100%
    });

    return () => controls.stop();
  }, [count]);

  const word = "MARVELOUS";
  const letters = word.split("");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { y: "120%", opacity: 0, rotateX: -45, scale: 0.9 },
    show: { 
      y: "0%", 
      opacity: 1, 
      rotateX: 0,
      scale: 1,
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          exit={{ 
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
            transition: { duration: 1.6, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[1000] flex flex-col justify-between bg-emerald-950 overflow-hidden px-6 py-10 md:px-16 md:py-16 select-none pointer-events-none"
        >
          {/* Background Elements */}
          <div className="absolute inset-0 cinematic-glow opacity-50 z-0 pointer-events-none" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+')] mix-blend-overlay opacity-50 z-0 pointer-events-none" />

          {/* Top Row: Brand Monogram & Status */}
          <div className="w-full flex items-center justify-between relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <Logo className="w-6 h-6 md:w-8 md:h-8 text-gold" />
              <span className="font-mono text-[9px] md:text-[10px] text-ivory/50 tracking-[0.3em] uppercase">MARVELOUS MEDIA</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="font-mono text-[8px] md:text-[9px] text-gold tracking-widest uppercase">INITIALIZING SEQUENCE</span>
            </motion.div>
          </div>

          {/* Center: Monolithic Text Reveal */}
          <div className="relative flex flex-col items-center justify-center z-10 flex-1">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex overflow-hidden pb-4 md:pb-8 pt-4 perspective-[1000px]" 
            >
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  variants={item}
                  className="font-serif text-7xl md:text-9xl lg:text-[12rem] tracking-tight leading-[0.8] text-gold-gradient font-light inline-block"
                  style={{ transformOrigin: "bottom center" }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="font-sans text-[9px] md:text-xs tracking-[0.8em] md:tracking-[1em] text-ivory/60 uppercase mt-4 md:mt-8 ml-2">
                Redefining the digital experience
              </p>
            </motion.div>
          </div>

          {/* Bottom Row: Preloader count and timeline bar */}
          <div className="w-full relative z-10 flex flex-col gap-6 md:gap-8">
            <div className="flex items-end justify-between">
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="hidden md:flex flex-col text-left"
              >
                <span className="font-mono text-[9px] text-gold/60 uppercase tracking-[0.3em] mb-1">SYSTEM STATUS</span>
                <span className="font-sans text-xs text-ivory/50 tracking-wider">Loading high-fidelity assets</span>
              </motion.div>

              <div className="flex items-baseline gap-2 text-right ml-auto">
                <motion.span 
                  className="font-serif text-7xl md:text-[11rem] text-ivory font-light tracking-tighter leading-[0.75]" 
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {displayCount < 10 ? `0${displayCount}` : displayCount}
                </motion.span>
                <span className="font-sans text-xl md:text-4xl text-gold font-bold">%</span>
              </div>
            </div>

            {/* Timeline tracking line */}
            <motion.div 
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-[1px] md:h-[2px] bg-white/10 relative overflow-hidden origin-left"
            >
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold/50 via-gold to-ivory shadow-[0_0_15px_rgba(197,160,68,0.8)]"
                style={{ width: widthTransform }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
