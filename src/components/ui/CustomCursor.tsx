import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';

type CursorType = 'default' | 'play' | 'view' | 'case-study' | 'explore';

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorType, setCursorType] = useState<CursorType>('default');
  const [isVisible, setIsVisible] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 28, stiffness: 280, mass: 0.25 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Extract cursor actions from attributes
      const matchCustomCursor = target.closest('[data-cursor]') as HTMLElement | null;
      if (matchCustomCursor) {
        const actionType = matchCustomCursor.getAttribute('data-cursor') as CursorType;
        if (actionType) {
          setCursorType(actionType);
          setIsHovering(true);
          return;
        }
      }

      setCursorType('default');

      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  if (!isVisible) return null;

  const isCustomState = cursorType !== 'default';

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center will-change-transform"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: isCustomState ? 'normal' : 'difference',
        }}
        animate={{
          width: isCustomState ? 84 : isHovering ? 56 : 24,
          height: isCustomState ? 84 : isHovering ? 56 : 24,
          backgroundColor: isCustomState 
            ? 'rgba(197, 160, 68, 0.95)' 
            : isHovering 
              ? 'rgba(250, 250, 248, 1)' 
              : 'transparent',
          borderWidth: isCustomState ? '1px' : isHovering ? '0px' : '1px',
          borderColor: isCustomState 
            ? 'rgba(197, 160, 68, 1)' 
            : isHovering 
              ? 'transparent' 
              : 'rgba(197, 160, 68, 0.4)',
          opacity: 1
        }}
      >
        <AnimatePresence mode="wait">
          {isCustomState && (
            <motion.div
              key={cursorType}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex items-center justify-center relative overflow-hidden"
            >
              {cursorType === 'play' ? (
                <svg className="animate-[spin_12s_linear_infinite] w-full h-full p-2 absolute inset-0 z-10" viewBox="0 0 100 100">
                  <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                  <text className="fill-emerald-950 font-bold font-mono text-[8px] uppercase tracking-[0.18em]">
                    <textPath href="#circlePath" startOffset="0%">
                      PLAY REEL • PLAY REEL •
                    </textPath>
                  </text>
                </svg>
              ) : (
                <span className="text-[9px] font-mono font-black text-emerald-950 uppercase tracking-[0.2em] select-none text-center leading-none">
                  {cursorType === 'case-study' ? 'VIEW' : cursorType === 'explore' ? 'OPEN' : cursorType}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-gold rounded-full pointer-events-none z-[10000] shadow-[0_0_10px_2px_rgba(197,160,68,0.5)]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering || isCustomState ? 0 : 1,
          opacity: isHovering || isCustomState ? 0 : 1
        }}
      />
    </>
  );
};
