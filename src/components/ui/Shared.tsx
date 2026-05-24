import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface GoldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'outline';
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const GoldButton = ({ variant = 'filled', children, className = '', ...props }: GoldButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "px-10 py-4 rounded-full font-sans font-semibold tracking-widest text-xs uppercase transition-all duration-500 relative overflow-hidden group shadow-lg",
        variant === 'filled' 
          ? "bg-gold text-emerald-950 shadow-gold/20" 
          : "border border-gold text-gold hover:bg-gold hover:text-emerald-950",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'filled' && (
        <span className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}
    </motion.button>
  );
};

export const SectionLabel = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("flex flex-col gap-2 mb-4", className)}>
    <div className="w-12 h-[1px] bg-gold" />
    <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-medium">{children}</span>
  </div>
);

export const GoldDivider = ({ className }: { className?: string }) => (
  <div className={cn("w-full h-[1px] bg-linear-to-r from-transparent via-gold/30 to-transparent", className)} />
);
