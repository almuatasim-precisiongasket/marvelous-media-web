import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useLenis } from 'lenis/react';

const SECTIONS = [
  { id: 'hero', label: '01 / INTRO' },
  { id: 'the-problem', label: '02 / CHALLENGE' },
  { id: 'why-choose-us', label: '03 / VALUE' },
  { id: 'showreel', label: '04 / CINEMA' },
  { id: 'portfolio', label: '05 / WORK' },
  { id: 'services', label: '06 / CAPABILITIES' },
  { id: 'methodology', label: '07 / METRICS' },
  { id: 'pricing', label: '08 / INVESTMENT' },
  { id: 'testimonials', label: '09 / WORDS' },
];

export const ScrollProgress = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const lenis = useLenis();
  
  // Smooth out the progress bar movement
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const percentage = useTransform(scrollYProgress, (value) => 
    Math.min(100, Math.round(value * 100))
  );

  const [percentVal, setPercentVal] = useState(0);

  useEffect(() => {
    return percentage.onChange((v) => {
      setPercentVal(v);
    });
  }, [percentage]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Center-biased section detection
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleScrollTo = (id: string) => {
    if (lenis) {
      lenis.scrollTo(`#${id}`, { offset: 0, duration: 1.5 });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* Elegantly minimal top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold/40 via-gold to-gold/40 origin-left z-[9999] pointer-events-none"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Luxury Radial/Line Navigation HUD - Sticky sidebar on right */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[49] hidden xl:flex flex-col items-center gap-8 pointer-events-auto">
        
        {/* Real-time Percentage Tracker */}
        <div className="flex flex-col items-center text-center select-none font-mono">
          <span className="text-[10px] text-gold/40 uppercase tracking-widest mb-1 font-bold">Progress</span>
          <div className="relative flex items-center justify-center">
            {/* Ambient gold glow */}
            <div className="absolute inset-0 rounded-full bg-gold/5 blur-sm" />
            
            <svg className="w-12 h-12 transform -rotate-90">
              {/* Main outline track */}
              <circle
                cx="24"
                cy="24"
                r="18"
                className="stroke-emerald-950/40"
                strokeWidth="1.5"
                fill="transparent"
              />
              {/* Dynamic scroll border progress */}
              <motion.circle
                cx="24"
                cy="24"
                r="18"
                className="stroke-gold"
                strokeWidth="1.5"
                fill="transparent"
                strokeDasharray="113.1" // 2 * PI * r
                style={{
                  strokeDashoffset: useTransform(scrollYProgress, (v) => 113.1 - (v * 113.1)),
                }}
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-gold tracking-tighter">
              {percentVal}%
            </span>
          </div>
        </div>

        {/* Elegant Vertical Section Dot-Grid Track */}
        <div className="relative flex flex-col items-center py-4">
          {/* Vertical tracker line behind dots */}
          <div className="absolute top-0 bottom-0 w-px bg-emerald-950/50" />
          <motion.div 
            className="absolute top-0 w-px bg-gold/60 origin-top"
            style={{ height: '100%', scaleY }}
          />

          {/* Section Indicator dots */}
          <div className="flex flex-col items-center gap-6 relative z-10 py-2">
            {SECTIONS.map((section, idx) => {
              const works = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => handleScrollTo(section.id)}
                  className="group relative flex items-center justify-center h-4 w-4 focus:outline-hidden"
                  aria-label={`Scroll to ${section.label}`}
                >
                  {/* Outer active ring halo */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-gold/40 bg-emerald-950/80 transition-opacity"
                    animate={{
                      scale: works ? 1.4 : 0.8,
                      opacity: works ? 1 : 0,
                    }}
                  />
                  
                  {/* Core tracking bullet */}
                  <motion.div
                    className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                    animate={{
                      backgroundColor: works ? '#c5a044' : 'rgba(197, 160, 68, 0.25)',
                      scale: works ? 1.2 : 1,
                    }}
                    whileHover={{ scale: 1.5, backgroundColor: '#c5a044' }}
                  />

                  {/* High fashion label reveal on hover */}
                  <div className="absolute right-7 py-0.5 px-3 rounded-xs border border-gold/15 bg-emerald-950/95 backdrop-blur-md opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0 whitespace-nowrap shadow-xl">
                    <span className="text-[9px] font-mono tracking-[0.2em] font-black text-gold uppercase">
                      {section.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist Section Display Status at the bottom of Right HUD */}
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 flex items-center justify-center rotate-90 origin-center whitespace-nowrap">
            <span className="text-[10px] tracking-[0.25em] font-mono font-bold text-gold/30">
              {SECTIONS.find(s => s.id === activeSection)?.label || 'AWWWARDS'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
