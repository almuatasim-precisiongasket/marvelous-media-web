import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { Play, X } from 'lucide-react';
import { SectionLabel } from '../ui/Shared';
import { Magnetic } from '../ui/Magnetic';
import { TextReveal } from '../ui/TextReveal';

export const Showreel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the showreel scroll entry
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  // Soft elastic transitions for scroll integration
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001
  });

  // Scale, roundness and viewport coverage of the widescreen frame
  const widthVal = useTransform(smoothProgress, [0, 1], ["82%", "100%"]);
  const borderRadVal = useTransform(smoothProgress, [0, 1], ["32px", "0px"]);
  const scaleVal = useTransform(smoothProgress, [0, 1], [0.95, 1.05]);

  const [isVideoVisible, setIsVideoVisible] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Lazy render the heavy video element to save initial bandwidth
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVideoVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      id="showreel" 
      className="relative w-full h-[85vh] min-h-[650px] flex items-center justify-center overflow-hidden py-24 bg-emerald-950/25"
    >
      {/* Background Cinematic Theater Zoom (Awwwards standard) */}
      <motion.div 
        style={{
          width: widthVal,
          borderRadius: borderRadVal,
        }}
        className="absolute inset-y-0 z-0 bg-emerald-950 overflow-hidden mx-auto border border-gold/10 flex items-center justify-center"
      >
        <motion.div 
          style={{ scale: scaleVal }}
          className="absolute inset-0 w-full h-full"
        >
          {isVideoVisible ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover filter brightness-[0.35] grayscale-[0.2]"
              poster="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&q=80&w=2000"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-set-of-lights-in-a-video-studio-32360-large.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&q=80&w=1200"
              alt="Cinematic Poster"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter brightness-[0.35] grayscale-[0.2]"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-emerald-950/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-t from-emerald-950 via-transparent to-emerald-950" />
        </motion.div>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="flex flex-col items-center"
        >
          <SectionLabel className="mb-8 items-center">The Showreel</SectionLabel>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-ivory mb-12 uppercase tracking-wide">
             <TextReveal delay={0.1}>Cinematic</TextReveal> <span className="text-gold-gradient italic lowercase pr-4"><TextReveal delay={0.25}>Excellence</TextReveal></span>
          </h2>

          <Magnetic intensity={0.4} tolerance={60}>
            <motion.button
              onClick={() => setIsOpen(true)}
              data-cursor="play"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full border border-gold/30 backdrop-blur-md bg-emerald-950/40 hover:bg-gold/20 transition-all duration-700 z-20 overflow-hidden shadow-[0_0_50px_rgba(197,160,68,0.15)] hover:shadow-[0_0_60px_rgba(197,160,68,0.3)]"
            >
               <div className="absolute inset-0 rounded-full border border-gold/20 animate-ping group-hover:animate-none" style={{ animationDuration: '3s' }} />
               <div className="absolute inset-2 rounded-full border border-dashed border-gold/30 animate-[spin_20s_linear_infinite]" />
               <Play className="w-8 h-8 md:w-10 md:h-10 text-gold translate-x-1 group-hover:scale-110 transition-transform duration-500" fill="currentColor" />
            </motion.button>
          </Magnetic>
          
          <p className="mt-10 text-gold/80 text-[10px] md:text-xs tracking-[0.5em] uppercase font-bold">
            Watch Full Reel / 2026
          </p>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[1000] bg-emerald-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 use-native-cursor"
            onClick={() => setIsOpen(false)}
          >
             <button 
               onClick={() => setIsOpen(false)}
               className="absolute top-6 right-6 md:top-12 md:right-12 text-gold/60 hover:text-gold transition-colors z-[1010] bg-emerald-950/80 p-4 rounded-full border border-gold/20 backdrop-blur-md"
               aria-label="Close Showreel"
             >
               <X size={24} />
             </button>
             
             <motion.div 
               initial={{ scale: 0.95, y: 20, opacity: 0 }}
               animate={{ scale: 1, y: 0, opacity: 1 }}
               exit={{ scale: 0.95, y: 20, opacity: 0 }}
               transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
               className="relative w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden border border-gold/20 shadow-[0_0_100px_rgba(197,160,68,0.15)]"
               onClick={e => e.stopPropagation()}
             >
                <video 
                  controls 
                  autoPlay 
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-sleek-black-dress-and-gold-jewelry-4174-large.mp4"
                />
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
