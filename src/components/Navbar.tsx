import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { GoldButton } from './ui/Shared';
import { Logo } from './ui/Logo';
import { cn } from '@/src/lib/utils';
import { Magnetic } from './ui/Magnetic';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Process', href: '#methodology' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold origin-left z-[100] shadow-[0_0_15px_rgba(197,160,68,0.8)]"
        style={{ scaleX }}
      />
      <nav className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12 scroll-shrink-header mt-1",
        isScrolled ? "luxury-blur py-3 border-b border-gold/10" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <Logo className="w-12 h-12" />
            <span className="hidden sm:block font-serif text-xl md:text-2xl font-semibold tracking-wider text-gold-gradient">
              MARVELOUS MEDIA
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Magnetic key={link.name} intensity={0.15} tolerance={30}>
                <a
                  href={link.href}
                  className="block p-2 text-ivory/70 hover:text-gold text-[10px] tracking-[0.2em] uppercase font-medium transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </Magnetic>
            ))}
          </div>

          {/* Action */}
          <div className="hidden md:block">
            <Magnetic intensity={0.2} tolerance={40}>
              <GoldButton variant="outline" className="px-6 py-2">Book a Shoot</GoldButton>
            </Magnetic>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gold"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 z-[60] bg-emerald-950 flex flex-col items-center justify-center gap-8"
            >
              <button
                className="absolute top-8 right-8 text-gold"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={32} />
              </button>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-3xl text-gold hover:text-ivory transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <GoldButton className="mt-4">Book a Shoot</GoldButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
