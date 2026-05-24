import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number; // Adjusts speed of parallax movement, e.g. 0.15, -0.1
  zoom?: number; // Inherent scale of the image to prevent edge spill, e.g. 1.2
}

export const ParallaxImage = ({
  src,
  alt,
  className = "",
  speed = 0.15,
  zoom = 1.2
}: ParallaxImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Intersection observer for the clip-path reveal
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Track scroll position of this container specifically
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to a vertical translateY shift
  const yShift = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${speed * 100}%`, `${speed * 100}%`]
  );

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden w-full h-full select-none bg-emerald-990 ${className}`}
    >
      <motion.div 
        className="w-full h-full relative"
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: isInView ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="absolute top-0 left-0 w-full h-full object-cover origin-center"
          style={{
            y: yShift,
            scale: zoom,
            filter: isInView ? "brightness(1) contrast(1)" : "brightness(0.5) contrast(1.2)"
          }}
          transition={{ duration: 2, ease: "easeOut" }}
          referrerPolicy="no-referrer"
        />
        {/* Ambient glass highlighting overlaid on top of the image */}
        <div className="absolute inset-0 bg-linear-to-t from-emerald-950/45 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 border border-gold/10 pointer-events-none" />
      </motion.div>
    </div>
  );
};
