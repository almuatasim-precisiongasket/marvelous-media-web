import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ScrollSlideTextProps {
  text: string;
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

export function ScrollSlideText({
  text,
  direction = "left",
  speed = 100,
  className = "",
}: ScrollSlideTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range = direction === "left" ? [speed, -speed] : [-speed, speed];
  const rawX = useTransform(scrollYProgress, [0, 1], range);
  const x = useSpring(rawX, { damping: 30, stiffness: 100, mass: 0.8 });

  return (
    <div ref={ref} className={`overflow-hidden whitespace-nowrap w-full ${className}`}>
      <motion.div style={{ x }} className="inline-block w-max">
        <h2 className="text-[10vw] md:text-[8vw] font-black uppercase tracking-tighter opacity-10 leading-none">
          {text} {text} {text} {text} {text} {text}
        </h2>
      </motion.div>
    </div>
  );
}
