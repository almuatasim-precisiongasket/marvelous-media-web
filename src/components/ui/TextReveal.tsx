import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface TextRevealProps {
  children: string | React.ReactNode;
  className?: string;
  delay?: number;
}

export const TextReveal = ({ children, className = "", delay = 0 }: TextRevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // If children is a string, split by words for a staggered effect
  if (typeof children === 'string') {
    const words = children.split(' ');
    
    return (
      <span ref={ref} className={`relative flex flex-wrap ${className}`}>
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-flex relative mr-[0.25em]">
            <motion.span
              initial={{ y: "120%", opacity: 0, rotate: 4 }}
              animate={isInView ? { y: 0, opacity: 1, rotate: 0 } : { y: "120%", opacity: 0, rotate: 4 }}
              transition={{ 
                duration: 1.2, 
                ease: [0.16, 1, 0.3, 1], 
                delay: delay + (i * 0.05) 
              }}
              className="origin-top-left"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  // Fallback for ReactNode children
  return (
    <span ref={ref} className={`relative overflow-hidden inline-flex ${className}`}>
      <motion.span
        initial={{ y: "120%", opacity: 0, rotate: 2 }}
        animate={isInView ? { y: 0, opacity: 1, rotate: 0 } : { y: "120%", opacity: 0, rotate: 2 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
        className="origin-top-left block"
      >
        {children}
      </motion.span>
    </span>
  );
};

