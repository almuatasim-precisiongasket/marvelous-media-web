import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionLabel } from '../ui/Shared';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    content: "The visuals Marvelous Media produced for our heritage jewelry launch didn't just look luxury—they felt immortal. Our conversion rate in the luxury segment peaked at 35%.",
    author: "Ishaan Mukherjee",
    brand: "SABYASACHI",
    role: "BRAND DIRECTOR"
  },
  {
    content: "They understand the Indian D2C premium space like no other. The cinematic treatment of our skincare range has completely elevated our perceived value globally.",
    author: "Ananya Iyer",
    brand: "FOREST ESSENTIALS",
    role: "CHIEF MARKETING OFFICER"
  },
  {
    content: "Their attention to the 'cultural texture' of Indian luxury is surgically precise. Every frame they deliver is a masterpiece of lighting and creative direction.",
    author: "Rahul Batra",
    brand: "TITAN",
    role: "HEAD OF CREATIVE"
  }
];

export const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      {/* Giant Background Watermark */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-[0.03] md:opacity-[0.05] pointer-events-none select-none z-0">
        <span className="font-serif text-[180px] md:text-[300px] leading-none uppercase tracking-wider text-ivory font-bold block">
          VOICES
        </span>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <SectionLabel className="items-center">Voices of Success</SectionLabel>
        <h2 className="font-serif text-4xl md:text-6xl text-ivory mb-16 mt-4">
          Approved by <span className="italic text-gold">Iconic Brands</span>
        </h2>

        <div className="relative min-h-[350px] flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center"
            >
              <Quote size={56} className="text-gold mb-8 opacity-30 stroke-[1.5]" />
              
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-[2.2rem] leading-relaxed italic text-ivory/90 mb-10 max-w-3xl">
                "{testimonials[index].content}"
              </blockquote>
              
              <div className="mt-8">
                <p className="font-sans text-xs font-extrabold text-gold uppercase tracking-[0.25em]">{testimonials[index].author}</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-ivory/40 mt-2 font-medium">{testimonials[index].role} @ {testimonials[index].brand}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12 relative z-20">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setIndex(i)}
                className={`transition-all duration-500 rounded-full cursor-pointer ${
                  index === i ? 'bg-gold w-8 h-2' : 'bg-gold/20 w-2 h-2 hover:bg-gold/45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
