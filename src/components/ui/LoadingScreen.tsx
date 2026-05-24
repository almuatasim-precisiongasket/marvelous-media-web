import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

export const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1600; // 1.6 seconds smooth preloader count
    const intervalTime = 16;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      start += step + Math.random() * 2; // add organic slight jitter to count-up speed
      if (start >= 100) {
        start = 100;
        clearInterval(timer);
        setTimeout(() => {
          setIsVisible(false);
        }, 350); // elegant delay after hitting 100
      }
      setCount(Math.min(100, Math.floor(start)));
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          exit={{ 
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
            transition: { duration: 1.1, ease: [0.86, 0, 0.07, 1] } 
          }}
          className="fixed inset-0 z-[1000] flex flex-col justify-between bg-emerald-950 overflow-hidden px-8 py-12 md:px-24 md:py-20 select-none pointer-events-none"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 cinematic-glow opacity-30 z-0 pointer-events-none" />

          {/* Top Row: Brand Monogram & Status */}
          <div className="w-full flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <Logo className="w-8 h-8 text-gold" />
              <span className="font-mono text-[10px] text-ivory/40 tracking-[0.3em] uppercase">MARVELOUS MEDIA</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
              <span className="font-mono text-[9px] text-gold tracking-widest uppercase">ESTABLISHING DESIRE</span>
            </div>
          </div>

          {/* Center: Major Monolithic Branding */}
          <div className="relative flex flex-col items-center z-10 max-w-lg mx-auto text-center">
            {/* Elegant Fade in Logo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 opacity-25"
            >
              <Logo className="w-32 h-32 md:w-40 md:h-40" />
            </motion.div>

            {/* Marvelous Text Reveal */}
            <motion.div
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-[0.25em] leading-none text-gold-gradient font-light mb-4">
                MARVELOUS
              </h1>
              
              {/* Cinematic Subtitle */}
              <p className="font-sans text-[10px] md:text-xs tracking-[0.6em] text-ivory/60 uppercase">
                Visual positioning for luxury commerce
              </p>
            </motion.div>
          </div>

          {/* Bottom Row: Preloader count and timeline bar */}
          <div className="w-full relative z-10 flex flex-col gap-8">
            <div className="flex items-end justify-between">
              
              {/* Creative Ethos */}
              <div className="hidden md:flex flex-col text-left">
                <span className="font-mono text-[9px] text-gold/60 uppercase tracking-[0.3em] mb-1">DESIGN PARAMETERS</span>
                <span className="font-sans text-xs text-ivory/50 tracking-wider">Premium Motion • Interactive WebGL Ambient</span>
              </div>

              {/* Large Editorial Serif Count */}
              <div className="flex items-baseline gap-1 text-right ml-auto">
                <span className="font-serif text-6xl md:text-9xl text-ivory/90 font-light tracking-tighter leading-none">
                  {count < 10 ? `0${count}` : count}
                </span>
                <span className="font-sans text-xl md:text-2xl text-gold font-bold">%</span>
              </div>
            </div>

            {/* Full viewport width timeline tracking line */}
            <div className="w-full h-[2px] bg-white/5 relative overflow-hidden rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold via-gold-light to-gold shadow-[0_0_8px_rgba(197,160,68,0.8)]"
                style={{ width: `${count}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
