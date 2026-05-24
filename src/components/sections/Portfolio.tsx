import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { SectionLabel, GoldButton } from '../ui/Shared';
import { ArrowUpRight } from 'lucide-react';
import { ScrollSlideText } from '../ui/ScrollSlideText';

const projects = [
  { id: 1, category: 'Perfume', title: 'Essence Noir', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800', role: 'Art Direction' },
  { id: 2, category: 'Watches', title: 'Chronos Gold', image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800', role: 'CGI & Motion' },
  { id: 3, category: 'Skincare', title: 'Silk Hydra', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800', role: 'Commercial Stylization' },
  { id: 4, category: 'Jewelry', title: 'Aura Bands', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800', role: 'Campaign Production' },
  { id: 5, category: 'Perfume', title: 'Rose Velvet', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800', role: 'Studio Photography' },
  { id: 6, category: 'Lifestyle', title: 'Urban Elite', image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&q=80&w=800', role: 'Brand Identity' },
];

export const Portfolio = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the vertical scrolling of this entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 25,
    restDelta: 0.001,
  });

  // Calculate the horizontal translation mapping
  // We have a Title slide + 6 project slides + 1 CTA slide = 8 slides total.
  // Each slide takes roughly 100vw, so total width is 800vw.
  // Translating -700vw (so the last slide sits in view)
  const x = useTransform(smoothProgress, [0, 1], ["0vw", "-680vw"]);

  return (
    <section
      ref={containerRef}
      id="portfolio"
      className="relative h-[450vh] bg-emerald-950/80 border-y border-gold/10 overflow-visible"
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        
        {/* Cinematic ambient lighting */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-990/60 to-emerald-950 pointer-events-none z-0" />
        <div className="absolute top-[10%] left-0 w-full z-0 opacity-[0.03] pointer-events-none">
          <ScrollSlideText text="SELECTED WORK" speed={250} direction="left" />
        </div>

        {/* The horizontal track */}
        <motion.div style={{ x }} className="flex h-full items-center z-10 w-max pr-[20vw] select-none">
          
          {/* Slide 1: Editorial Title Screen */}
          <div className="w-[100vw] h-full flex flex-col justify-center px-12 md:px-24 relative">
            <div className="max-w-4xl relative z-10">
              <SectionLabel className="mb-6">Case Studies</SectionLabel>
              <h2 className="font-serif text-5xl md:text-8xl lg:text-9xl text-ivory leading-tight drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                Selected <br />
                <span className="text-gold italic font-light">Narratives</span>
              </h2>
              <div className="w-16 h-[1px] bg-gold/50 my-10" />
              <p className="font-sans text-ivory/60 text-lg md:text-2xl font-light leading-relaxed max-w-xl">
                A highly curated archive of campaigns, product stylizations, and visual architectures designed to command attention and maximize brand ROI.
              </p>
              
              {/* Luxury Scroll indicator */}
              <div className="mt-12 flex items-center gap-4 text-gold/60">
                <span className="text-xs font-mono uppercase tracking-[0.3em] animate-pulse">Scroll Down To Browse</span>
                <div className="w-24 h-[1px] bg-gradient-to-r from-gold to-transparent" />
              </div>
            </div>
          </div>

          {/* Slides 2-7: The Case Studies */}
          {projects.map((project, index) => {
            // Apply unique parallax speed offsets within each card's coordinates
            const innerX = useTransform(smoothProgress, [0.1 * index, 0.1 * (index + 2)], ["40px", "-40px"]);
            const numY = useTransform(smoothProgress, [0.1 * index, 0.1 * (index + 2)], ["-20px", "20px"]);

            return (
              <div
                key={project.id}
                className="w-[85vw] md:w-[70vw] lg:w-[65vw] h-full flex items-center px-8 md:px-16 relative group"
              >
                {/* Visual clipping mask frame (Expensive transition) */}
                <div className="relative w-full h-[60vh] md:h-[65vh] bg-emerald-990 border border-gold/15 overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.5)] rounded-xs transform transition-transform duration-700 group-hover:scale-[1.01] group-hover:border-gold/30">
                  
                  {/* Floating Outline Number (Depth Layer) */}
                  <motion.span
                    style={{ y: numY }}
                    className="absolute -top-8 -right-6 font-serif text-[10rem] md:text-[14rem] lg:text-[18rem] text-gold/5 font-black select-none pointer-events-none z-0"
                  >
                    0{project.id}
                  </motion.span>

                  {/* Parallax Image Content */}
                  <motion.div style={{ x: innerX }} className="absolute -inset-x-12 inset-y-0 z-10 origin-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover filter brightness-[0.75] contrast-[1.05] grayscale-[0.1] transition-all duration-1000 group-hover:scale-105 group-hover:brightness-[0.85]"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>

                  {/* Editorial Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-990 via-emerald-990/10 to-transparent z-20 pointer-events-none" />

                  {/* Project Details Cards (Floating foreground coordinates) */}
                  <div className="absolute bottom-8 left-8 right-8 z-30 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                      {/* Category Label */}
                      <span className="inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-emerald-950/80 backdrop-blur-md text-gold text-[10px] uppercase font-bold tracking-[0.25em] mb-4">
                        {project.category}
                      </span>
                      {/* Luxury Title */}
                      <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl text-ivory tracking-wide leading-none">
                        {project.title}
                      </h3>
                      {/* Role Sub-title */}
                      <p className="font-mono text-ivory/50 text-xs md:text-sm tracking-widest mt-2 uppercase">
                        {project.role}
                      </p>
                    </div>

                    {/* Interactive Button */}
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-gold/30 flex items-center justify-center bg-emerald-950/80 backdrop-blur-md transform transition-all duration-500 group-hover:bg-gold group-hover:scale-110 shadow-lg cursor-pointer">
                      <ArrowUpRight className="text-gold group-hover:text-emerald-950 w-5 h-5 md:w-6 md:h-6 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Slide 8: Interactive CTA Slide */}
          <div className="w-[100vw] h-full flex flex-col justify-center px-12 md:px-24 relative">
            <div className="max-w-3xl relative z-10">
              <span className="font-mono text-gold text-xs tracking-[0.4em] uppercase block mb-6">Let's Create Together</span>
              <h2 className="font-serif text-5xl md:text-8xl text-ivory leading-[1.1] mb-12">
                Define Your <br />
                <span className="text-gold-gradient italic font-light lowercase">narrative.</span>
              </h2>
              
              <a href="#pricing">
                <GoldButton variant="filled" className="px-10 py-5">
                  <span className="text-sm tracking-[0.2em] font-bold">START A PROJECT</span>
                </GoldButton>
              </a>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
