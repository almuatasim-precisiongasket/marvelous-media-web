import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface FadeUpProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
  viewportMargin?: string;
}

export const FadeUp: React.FC<FadeUpProps> = ({ 
  children, 
  delay = 0, 
  duration = 1.2, 
  yOffset = 40,
  className = "",
  viewportMargin = "-50px",
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: "blur(8px)", rotateX: 10, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: viewportMargin as any }}
      transition={{ 
        duration, 
        delay, 
        ease: [0.16, 1, 0.3, 1] // Custom refined luxury bezier
      }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
