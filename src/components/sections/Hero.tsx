import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'motion/react';
import { MousePointer2, ChevronDown } from 'lucide-react';
import { GoldButton } from '../ui/Shared';
import { Magnetic } from '../ui/Magnetic';
import { TextReveal } from '../ui/TextReveal';
import { ScrollParallax } from '../ui/ScrollParallax';
import { ScrollSlideText } from '../ui/ScrollSlideText';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll space of the Hero section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth easing springs to bind values perfectly
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    restDelta: 0.001
  });

  // Dynamic coordinates relative to center
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth luxury spring dampening (Awwwards design signature)
  const springX = useSpring(mouseX, { stiffness: 45, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 22 });

  // Map mouse coordinate offsets for geometric accents
  const shiftX = useTransform(springX, [-600, 600], [-30, 30]);
  const shiftY = useTransform(springY, [-600, 600], [-30, 30]);
  const tiltRotate = useTransform(springX, [-600, 600], [-3, 3]);

  // Architectural scale down as user scrolls past hero
  const scale = useTransform(smoothScroll, [0, 1], [1, 0.9]);
  const opacityHero = useTransform(smoothScroll, [0.5, 1], [1, 0.2]);
  const blurHero = useTransform(smoothScroll, [0.5, 1], ['blur(0px)', 'blur(12px)']);

  // Luxury halo background radial-gradient following the cursor dynamically
  const mouseRadialBg = useMotionTemplate`radial-gradient(750px circle at calc(50% + ${springX}px) calc(50% + ${springY}px), rgba(197, 160, 68, 0.05), transparent 75%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div ref={containerRef} className="h-screen w-full">
      <motion.section
        id="hero"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ scale, opacity: opacityHero, filter: blurHero }}
        className="sticky top-0 h-screen w-full flex items-center justify-center px-6 overflow-hidden pt-20 pb-16 origin-top"
      >
        {/* Dynamic Cursor Light Halo */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-0"
          style={{ background: mouseRadialBg }}
        />

        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="absolute inset-0 bg-emerald-950 pointer-events-none -z-10"
        />

        <div className="absolute top-[20%] left-0 w-full z-0 opacity-20 pointer-events-none mix-blend-overlay">
           <ScrollSlideText text="MARVELOUS" speed={300} direction="left" />
        </div>
        <div className="absolute top-[60%] left-0 w-full z-0 opacity-20 pointer-events-none mix-blend-overlay">
           <ScrollSlideText text="AGENCY" speed={400} direction="right" />
        </div>

        {/* Background Decorative Gradient */}
        <div className="absolute inset-0 bg-linear-to-b from-emerald-900/10 via-transparent to-transparent pointer-events-none z-0" />
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-screen z-0"
          style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/stardust.png')` }}
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">

          {/* Text Content */}
          <div className="lg:col-span-6 z-20">
            <ScrollParallax offset={80}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-gold" />
                <span className="font-mono text-xs tracking-widest text-ivory/60 uppercase">
                  Luxury Visual Agency
                </span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl xl:text-8xl leading-[1.05] mb-8">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                >
                  High ROI Meets
                </motion.div>
                <div className="overflow-hidden inline-block relative py-2 mt-2">
                  <motion.div
                    initial={{ y: "110%", opacity: 0, rotate: 2 }}
                    animate={{ y: "0%", opacity: 1, rotate: 0 }}
                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
                  >
                    <span className="text-gold-gradient italic pr-4 pb-2 block font-normal">Cultural Nuance</span>
                  </motion.div>
                </div>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 1.4, ease: "easeOut" }}
                className="font-sans text-ivory/60 text-xl lg:text-2xl max-w-lg mb-12 leading-relaxed font-light"
              >
                Strategic visual positioning that builds desire, commands premium pricing, and drives conversion.
              </motion.p>

              <div className="flex flex-wrap gap-6">
                <Magnetic intensity={0.2} tolerance={40}>
                  <a href="#portfolio" className="block focus:outline-hidden">
                    <GoldButton className="px-8 py-4 flex items-center gap-3 hover:gap-4 transition-all group">
                      <span className="text-sm tracking-widest text-[#1a3a30]">VIEW ARCHIVE</span>
                      <MousePointer2 className="w-4 h-4 group-hover:rotate-12 transition-transform text-[#1a3a30]" />
                    </GoldButton>
                  </a>
                </Magnetic>
                <Magnetic intensity={0.2} tolerance={40}>
                  <a
                    href="#services"
                    className="px-8 py-4 border border-ivory/20 hover:border-ivory/40 text-ivory text-sm tracking-widest transition-colors rounded-full text-center inline-block focus:outline-hidden"
                  >
                    OUR PROCESS
                  </a>
                  </Magnetic>
                </div>
              </motion.div>
            </ScrollParallax>
          </div>

          {/* Visual Mockups */}
          <div className="lg:col-span-6 relative h-[600px] lg:h-[800px] w-full z-10 flex items-center justify-center auto-pointer-events-none">
            <ScrollParallax offset={40} className="w-full h-full flex justify-center items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full h-full max-w-[500px]"
            >
              {/* Geometric Accents yielding smooth mouse responsiveness */}
              <motion.div
                style={{ x: shiftX, y: shiftY, rotate: tiltRotate }}
                className="absolute inset-0 z-0 animate-pulse-gold pointer-events-none"
              >
                <div className="absolute top-[20%] right-[10%] w-[120%] h-[60%] border border-gold/10 rounded-full blur-[2px] -rotate-12" />
                <div className="absolute bottom-[30%] left-[-20%] w-48 h-48 border border-gold/5 rotate-45" />
              </motion.div>

              {/* Float Elements (Background Watch Card under deep scroll parallax) */}
              <ScrollParallax offset={180} className="absolute top-16 right-4 z-10 w-48 h-64">
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="w-full h-full bg-emerald-990 shadow-2xl p-2 border border-gold/20 overflow-hidden"
                >
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400"
                  alt="Luxury Watch"
                  className="w-full h-full object-cover filter brightness-[0.7]"
                  referrerPolicy="no-referrer"
                />
                </motion.div>
              </ScrollParallax>

              {/* Perfume Bottle Main (Foreground Perfume Card under soft scroll parallax) */}
              <ScrollParallax offset={90} className="absolute top-[40%] left-1/2 -translate-x-[60%] -translate-y-1/2 z-30 w-72 h-[400px]">
                <div
                  className="w-full h-full bg-emerald-950 p-4 pb-12 border border-gold/30 shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col justify-between"
                >
                <div className="w-full h-full overflow-hidden relative group">
                  <img
                    src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400"
                    alt="Luxury Perfume"
                    className="w-full h-full object-cover filter brightness-90 contrast-125 transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="text-gold text-[10px] uppercase font-bold tracking-[0.3em]">Iconic</span>
                  <span className="text-ivory/40 text-[10px] font-mono">01</span>
                </div>
                </div>
              </ScrollParallax>

              {/* Float Elements (Foreground overlapping Skincare Card under strong scroll parallax) */}
              <ScrollParallax offset={140} className="absolute bottom-24 left-0 z-40 w-40 h-40">
                <motion.div
                  animate={{ x: [0, -5, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="w-full h-full bg-emerald-900 border border-gold/10 p-2 shadow-xl overflow-hidden"
                >
                <img
                  src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=400"
                  alt="Skincare Product"
                  className="w-full h-full object-cover opacity-80 filter grayscale-[0.2]"
                  referrerPolicy="no-referrer"
                />
                </motion.div>
              </ScrollParallax>

            </motion.div>
            </ScrollParallax>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-fade-out-indicator"
        >
          <span className="text-[10px] text-gold/60 uppercase tracking-[0.2em] font-bold">Scroll</span>
          <ChevronDown size={16} className="text-gold" />
        </motion.div>
      </motion.section>
    </div>
  );
};
