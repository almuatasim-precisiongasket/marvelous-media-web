import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'motion/react';

interface InfiniteMarqueeProps {
  items: string[];
  speed?: number;
  variant?: 'solid' | 'outline';
}

export const InfiniteMarquee = ({ items, speed = 25, variant = 'solid' }: InfiniteMarqueeProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isSolid = variant === 'solid';
  
  // Track scroll position of this exact marquee runner
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Extract raw scroll velocity for luxury skewing effects
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  
  // Map velocity to a subtle dynamic skew
  const skewVelocity = useTransform(smoothVelocity, [-1000, 1000], [4, -4]);

  // Soft spring to absorb abrupt mousewheel clicks
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Alternate parallax direction to create physical counter-motion
  const shiftAmount = isSolid ? 180 : -180;
  const scrollShift = useTransform(smoothProgress, [0, 1], [-shiftAmount, shiftAmount]);

  const containerClass = isSolid 
    ? "bg-gold py-6 border-y border-gold/20 z-20 relative shadow-[0_0_50px_rgba(197,160,68,0.15)] overflow-hidden" 
    : "bg-transparent py-12 md:py-24 overflow-hidden z-0 relative";
    
  const textClass = isSolid
    ? "text-emerald-950 font-serif text-3xl md:text-4xl lg:text-5xl uppercase tracking-widest whitespace-nowrap font-semibold"
    : "font-serif text-[4rem] md:text-[8rem] lg:text-[12rem] uppercase tracking-widest whitespace-nowrap opacity-40 font-bold leading-none";
    
  const separatorClass = isSolid
    ? "text-emerald-950/40 text-2xl md:text-4xl px-8"
    : "text-gold/30 text-4xl md:text-7xl px-12 md:px-24 mb-6";

  // Outline style logic
  const outlineStyles = !isSolid ? {
    WebkitTextStroke: '2px rgba(197, 160, 68, 0.4)',
    color: 'transparent'
  } : {};

  return (
    <div 
      ref={containerRef}
      className={`w-full flex-nowrap whitespace-nowrap ${containerClass}`}
    >
      <motion.div 
        style={{ 
          x: scrollShift,
          skewX: skewVelocity 
        }} 
        className="w-full flex-nowrap whitespace-nowrap origin-center"
      >
        <motion.div
          className="flex whitespace-nowrap w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: speed, repeat: Infinity }}
        >
          {/* Looping set 1 and 2 to ensure infinite coverage */}
          {[...Array(2)].map((_, groupIndex) => (
            <div key={groupIndex} className="flex items-center">
              {items.map((item, i) => (
                <React.Fragment key={i}>
                  <span className={textClass} style={outlineStyles}>
                    {item}
                  </span>
                  <span className={separatorClass}>✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};
