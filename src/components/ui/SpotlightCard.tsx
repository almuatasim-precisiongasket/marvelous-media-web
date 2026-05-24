import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const SpotlightCard = ({ children, className = "", intensity = 0.08 }: SpotlightCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  }

  // Golden halo spotlight following the user's cursor
  const background = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(197, 160, 68, ${intensity}), transparent 80%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl border border-gold/10 bg-emerald-900/15 backdrop-blur-md transition-all duration-700 hover:border-gold/35 group ${className}`}
    >
      {/* Dynamic Gold Light Halo */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background,
          opacity: isHovered ? 1 : 0,
        }}
      />
      
      {/* Elegant minimalist corners */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/30 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity duration-500 rounded-tl-sm" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/30 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-sm" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/30 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-sm" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/30 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity duration-500 rounded-br-sm" />

      {/* Grid crosshair backdrop highlight */}
      <div className="absolute inset-0 bg-radial from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};
