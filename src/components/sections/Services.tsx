import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'motion/react';
import { SectionLabel } from '../ui/Shared';

const features = [
  {
    title: "Creative Direction",
    subtitle: "Orchestrating visual desire.",
    description: "Every frame must serve a commercial purpose. We don't just shoot; we architect conversion through intentional mood, casting, and styling.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1600",
  },
  {
    title: "Cultural Nuance",
    subtitle: "Speaking the unwritten language.",
    description: "Aligning your brand with premium cultural codes. We integrate subtle cues that subconsciously signal luxury to high-net-worth audiences.",
    image: "https://images.unsplash.com/photo-1550974837-de12330a1099?auto=format&fit=crop&q=80&w=1600",
  },
  {
    title: "Retouching & CGI",
    subtitle: "Flawless reality distortion.",
    description: "In-house mastery of skin, texture, and light. We elevate the raw capture into impossible perfection that still breathes with realism.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1600",
  }
];

export const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 45, damping: 25, restDelta: 0.001 });

  return (
    <section id="services" ref={containerRef} className="relative h-[400vh] bg-emerald-990 font-sans">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col md:flex-row items-center justify-center">

        {/* Background ambient gradient that subtly shifts */}
        <div className="absolute inset-0 bg-linear-to-b from-emerald-990 via-emerald-950 to-emerald-990 z-0" />

        {/* The "Camera" Viewport - Left Side on Desktop (Visuals) */}
        <div className="relative w-full md:w-1/2 h-[50vh] md:h-full flex items-center justify-center px-4 md:px-12 lg:px-24 z-10 pt-24 md:pt-0">
          <div className="w-full h-full max-h-[60vh] md:max-h-[80vh] relative perspective-[1200px]">
            {features.map((feature, idx) => (
              <FeatureImage
                key={idx}
                index={idx}
                src={feature.image}
                progress={smoothProgress}
                total={features.length}
              />
            ))}
          </div>
        </div>

        {/* Text Viewport - Right Side on Desktop (Copy) */}
        <div className="relative w-full md:w-1/2 h-[50vh] md:h-full flex items-center justify-start px-8 md:px-12 lg:pr-24 z-20 pb-16 md:pb-0 pointer-events-none">
          <div className="w-full relative max-w-xl">
            <div className="absolute -top-16 md:-top-32 left-0">
              <SectionLabel>Core Disciplines</SectionLabel>
            </div>

            {features.map((feature, idx) => (
              <FeatureText
                key={idx}
                feature={feature}
                index={idx}
                progress={smoothProgress}
                total={features.length}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

const FeatureImage: React.FC<{ index: number, src: string, progress: MotionValue<number>, total: number }> = ({ index, src, progress, total }) => {
  const start = index / total;
  const peak = (index + 0.5) / total;
  const end = (index + 1) / total;

  const fadeInStart = Math.max(0, start - 0.05);
  const fadeInPeak = start + 0.05;
  const fadeOutStart = end - 0.05;
  const fadeOutEnd = Math.min(1, end + 0.05);

  // Crossfade opacity
  const opacity = useTransform(progress,
    [fadeInStart, fadeInPeak, fadeOutStart, fadeOutEnd],
    [0, 1, 1, 0]
  );

  // Cinematic zoom inward as it reveals
  const scale = useTransform(progress, [start, end], [1.15, 0.95]);

  // Internal image parallax
  const internalY = useTransform(progress, [start, end], [-30, 30]);

  // Subtle 3D rotation for depth (Apple style camera movement)
  const rotateX = useTransform(progress, [start, end], [10, -5]);
  const rotateY = useTransform(progress, [start, peak, end], [-5, 0, 5]);
  const y = useTransform(progress, [start, peak, end], [50, 0, -50]);

  return (
    <motion.div
      style={{ opacity, rotateX, rotateY, y, transformStyle: "preserve-3d" }}
      className="absolute inset-0 origin-center flex items-center justify-center shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
    >
      <div className="w-full h-full relative overflow-hidden ring-1 ring-gold/20 bg-emerald-950">
        <motion.img
          src={src}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-[120%] object-cover filter brightness-[1.15] contrast-[1.1] grayscale-[0.1] -top-[10%]"
          style={{ scale, y: internalY }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-emerald-990/30 mix-blend-overlay" />
      </div>
    </motion.div>
  );
}

const FeatureText: React.FC<{ feature: any, index: number, progress: MotionValue<number>, total: number }> = ({ feature, index, progress, total }) => {
  const start = index / total;
  const peak = (index + 0.5) / total;
  const end = (index + 1) / total;

  const fadeInStart = Math.max(0, start - 0.1);
  const fadeInPeak = start + 0.15;
  const fadeOutStart = end - 0.15;
  const fadeOutEnd = Math.min(1, end);

  // Soft slide up like a curtain
  const y = useTransform(progress,
    [fadeInStart, fadeInPeak, fadeOutStart, fadeOutEnd],
    [60, 0, 0, -60]
  );

  const opacity = useTransform(progress,
    [fadeInStart, fadeInPeak, fadeOutStart, fadeOutEnd],
    [0, 1, 1, 0]
  );

  // Depth blur for out-of-focus text
  const blur = useTransform(progress,
    [fadeInStart, fadeInPeak, fadeOutStart, fadeOutEnd],
    ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]
  );

  return (
    <motion.div
      style={{ y, opacity, filter: blur }}
      className="absolute top-1/2 -translate-y-1/2 left-0 w-full"
    >
      <h3 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-ivory mb-6 leading-[1.1] tracking-tight">
        {feature.title}
      </h3>
      <div className="w-12 h-[1px] bg-gold/50 mb-6" />
      <p className="font-sans text-xl md:text-2xl text-gold-gradient italic mb-4 font-light">
        {feature.subtitle}
      </p>
      <p className="font-sans text-base md:text-lg text-ivory/60 leading-relaxed font-light max-w-sm">
        {feature.description}
      </p>
    </motion.div>
  );
}
