/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { AmbientBackground } from './components/AmbientBackground';
import { FluidCanvas } from './components/ui/FluidCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { TheProblem } from './components/sections/TheProblem';
import { TrustSection } from './components/sections/TrustSection';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Showreel } from './components/sections/Showreel';
import { Portfolio } from './components/sections/Portfolio';
import { Services } from './components/sections/Services';
import { Methodology } from './components/sections/Methodology';
import { Pricing } from './components/sections/Pricing';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { CTABanner } from './components/sections/CTABanner';
import { Footer } from './components/sections/Footer';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { CustomCursor } from './components/ui/CustomCursor';
import { InfiniteMarquee } from './components/ui/InfiniteMarquee';
import { StatsBanner } from './components/sections/StatsBanner';

import { SmoothScrolling } from './components/ui/SmoothScrolling';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { NoiseOverlay } from './components/ui/NoiseOverlay';

export default function App() {
  const { scrollYProgress } = useScroll();

  // Parallax rates for different editorial fibers
  const yFib1 = useTransform(scrollYProgress, [0, 1], ['-20px', '20px']);
  const yFib2 = useTransform(scrollYProgress, [0, 1], ['40px', '-40px']);
  const yFib3 = useTransform(scrollYProgress, [0, 1], ['-30px', '30px']);
  const yFib4 = useTransform(scrollYProgress, [0, 1], ['30px', '-30px']);

  return (
    <SmoothScrolling>
      <div className="relative min-h-screen">
        <NoiseOverlay />
        <CustomCursor />
        <LoadingScreen />
        <ScrollProgress />

        {/* Luxury Editorial Background threads with structural parallax */}
        <div className="fixed inset-x-0 top-0 bottom-0 pointer-events-none z-10 flex justify-between max-w-7xl mx-auto px-6 opacity-[0.22] overflow-hidden">
          <motion.div style={{ y: yFib1 }} className="w-px h-[110%] -top-[5%] bg-gradient-to-b from-gold/15 via-gold/[0.02] to-gold/15 relative" />
          <motion.div style={{ y: yFib2 }} className="w-px h-[110%] -top-[5%] bg-gradient-to-b from-gold/10 via-gold/[0.01] to-gold/10 relative hidden sm:block" />
          <motion.div style={{ y: yFib3 }} className="w-px h-[110%] -top-[5%] bg-gradient-to-b from-gold/10 via-gold/[0.01] to-gold/10 relative hidden md:block" />
          <motion.div style={{ y: yFib4 }} className="w-px h-[110%] -top-[5%] bg-gradient-to-b from-gold/15 via-gold/[0.02] to-gold/15 relative" />
        </div>

        <AmbientBackground />
        <FluidCanvas />
        <Navbar />

        <main>
          <Hero />
          <TheProblem />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scroll-grow-line-center" />
          </div>

          <InfiniteMarquee
            items={['Cinematic Excellence', 'High-Converting Visuals', 'Luxury Commerce', 'Creative Direction']}
            speed={40}
            variant="outline"
          />
          <StatsBanner />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent scroll-grow-line-center" />
          </div>

          <TrustSection />
          <WhyChooseUs />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scroll-grow-line-center" />
          </div>

          <Showreel />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent scroll-grow-line-center" />
          </div>

          <InfiniteMarquee
            items={['Increase Your ROI', 'Book A Shoot Today', 'Transform Your Brand', 'Maximize Conversions']}
            speed={30}
            variant="solid"
          />
          <Portfolio />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scroll-grow-line-center" />
          </div>

          <Services />
          <Methodology />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent scroll-grow-line-center" />
          </div>

          <Pricing />
          <Testimonials />
          <FAQ />

          {/* Scroll-driven Divider */}
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scroll-grow-line-center" />
          </div>

          <CTABanner />
        </main>

        <Footer />
      </div>
    </SmoothScrolling>
  );
}

