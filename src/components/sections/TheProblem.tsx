import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

export const TheProblem = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Extremely smooth spring to simulate weight ("Rolls Royce door closing")
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 35, damping: 25, restDelta: 0.001 });

  // Pinned scene: darkens and words appear
  const bgOpacity = useTransform(smoothProgress, [0, 0.15], [0, 0.9]);
  const textScale = useTransform(smoothProgress, [0.05, 0.25], [0.95, 1]);
  
  // Word opacities and blurs (slow sequential reveal)
  const createWordOpacity = (start: number) => useTransform(smoothProgress, [start, start + 0.05], [0, 1]);
  const createWordBlur = (start: number) => useTransform(smoothProgress, [start, start + 0.05], ["blur(12px)", "blur(0px)"]);
  const createWordY = (start: number) => useTransform(smoothProgress, [start, start + 0.05], [20, 0]);

  const words = [
    { text: "Most ", start: 0.10 },
    { text: "D2C ", start: 0.13 },
    { text: "brands ", start: 0.16 },
    { text: "don't fail ", start: 0.19, highlight: true },
    { text: "because of products.", start: 0.22, break: true },
    { text: "They fail ", start: 0.28 },
    { text: "because visuals ", start: 0.31 },
    { text: "don't create ", start: 0.34, italic: true },
    { text: "desire.", start: 0.37 },
  ];

  // The text container fades out slightly as the product transformation starts
  const textContainerOpacity = useTransform(smoothProgress, [0.45, 0.55], [1, 0.15]);

  // Transformation Moment 
  const beforeAfterOpacity = useTransform(smoothProgress, [0.45, 0.55], [0, 1]);
  const beforeAfterY = useTransform(smoothProgress, [0.45, 0.55], [100, 0]);
  const beforeAfterScale = useTransform(smoothProgress, [0.45, 0.75], [0.9, 1.05]);
  
  // "After" image sweep
  const afterClipPath = useTransform(smoothProgress, [0.60, 0.85], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);

  return (
    <section id="the-problem" ref={containerRef} className="relative h-[400vh] bg-emerald-990 z-20">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
        {/* Background Image that slowly darkens */}
        <div className="absolute inset-0 z-0 bg-emerald-950">
           <motion.img 
              style={{ scale: beforeAfterScale }}
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=2000"
              alt="Raw Product Background"
              className="w-full h-full object-cover filter grayscale-[0.8] opacity-60"
              referrerPolicy="no-referrer"
           />
           <motion.div 
             className="absolute inset-0 bg-emerald-990 mix-blend-multiply"
             style={{ opacity: bgOpacity }}
           />
           <div className="absolute inset-0 bg-linear-to-t from-emerald-990 to-transparent" />
        </div>

        {/* The Copy */}
        <motion.div 
          style={{ scale: textScale, opacity: textContainerOpacity }} 
          className="relative z-10 max-w-5xl px-8 text-center flex flex-col gap-6"
        >
          <div className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1] text-ivory/90 font-light tracking-tight">
            {words.map((word, i) => {
              const opacity = createWordOpacity(word.start);
              const filter = createWordBlur(word.start);
              const y = createWordY(word.start);
              return (
                <React.Fragment key={i}>
                  <motion.span 
                    style={{ opacity, filter, y, display: "inline-block" }}
                    className={
                      word.highlight ? "text-gold-gradient font-medium" : 
                      word.italic ? "text-gold-gradient italic" : ""
                    }
                  >
                    {word.text}
                  </motion.span>
                  {word.break && <br className="hidden md:block"/>}
                  {word.break && <div className="h-4 md:h-8" />}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>

        {/* Transformation Moment Overlay (Before & After) */}
        <motion.div 
          style={{ opacity: beforeAfterOpacity, y: beforeAfterY }}
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
        >
          <motion.div style={{ scale: beforeAfterScale }} className="relative w-full max-w-[1200px] aspect-[4/3] md:aspect-video mx-6 overflow-hidden border border-gold/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
            
            {/* Base: Before Image */}
            <div className="absolute inset-0 bg-emerald-900 flex items-center justify-center p-8">
               <img 
                 src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800" 
                 className="w-1/2 object-contain opacity-40 grayscale" 
                 alt="Basic RAW"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute top-6 left-6 md:top-10 md:left-10 text-[10px] md:text-xs font-mono text-ivory/40 tracking-widest uppercase">
                 RAW INPUT / LOW DESIRE
               </div>
            </div>
            
            {/* Overlay: After Image (Revealed by ClipPath sweep) */}
            <motion.div 
              style={{ clipPath: afterClipPath }}
              className="absolute inset-0 bg-emerald-950 flex items-center justify-center"
            >
               <img 
                 src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1600" 
                 className="w-full h-full object-cover filter brightness-[1.1] contrast-[1.15]" 
                 alt="Premium"
                 referrerPolicy="no-referrer"
               />
               
               {/* Lighting Gradient overlay */}
               <div className="absolute inset-0 bg-linear-to-tr from-emerald-950/60 via-transparent to-gold/10 pointer-events-none mix-blend-overlay" />
               <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />

               <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 flex flex-col gap-2">
                 <div className="text-xl md:text-4xl font-serif text-ivory tracking-widest uppercase shadow-black drop-shadow-2xl">
                   Premium Conversion Visual
                 </div>
               </div>

               <div className="absolute top-6 right-6 md:top-10 md:right-10 flex items-center gap-3 bg-emerald-990/90 backdrop-blur-md px-4 py-2 rounded-full border border-gold/40 shadow-xl">
                 <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(197,160,68,1)] animate-pulse" />
                 <div className="text-[9px] md:text-xs font-mono text-gold tracking-widest pt-[2px]">CGI RENDERED</div>
               </div>

               {/* Scan line effect on reveal */}
               <div className="absolute top-0 right-0 w-1 h-full bg-linear-to-b from-transparent via-gold to-transparent shadow-[0_0_20px_rgba(197,160,68,1)]" />
            </motion.div>
            
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};
