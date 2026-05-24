import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel } from '../ui/Shared';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Zap, Target, Compass, Layers, Award, Sparkles } from 'lucide-react';
import { TextReveal } from '../ui/TextReveal';
import { ScrollParallax } from '../ui/ScrollParallax';

const reasons = [
  { id: '01', title: 'Studio Mastery', desc: 'World-class equipment and lighting techniques tailored to high-end product textures.', icon: Zap },
  { id: '02', title: 'Creative Direction', desc: 'End-to-end conceptualization that aligns visual output with your brand core.', icon: Sparkles },
  { id: '03', title: 'Cultural Nuance', desc: 'Deep understanding of Indian aesthetics and premium visual language, driving exponentially higher brand ROI.', icon: Compass },
  { id: '04', title: 'Retouching & CGI', desc: 'Surgical attention to detail in post-processing for a flawless, hyper-lux finish.', icon: Target },
  { id: '05', title: 'eCommerce Expertise', desc: 'Conversion-focused visual hierarchy designed specifically for D2C and Marketplace success.', icon: Layers },
  { id: '06', title: 'Luxury Styling', desc: 'Artisanal prop sourcing and set design that elevates perceived product value.', icon: Award },
];

export const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-24 px-6 bg-emerald-950/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
        
        {/* Left: Heading */}
        <div className="lg:col-span-5 sticky top-32">
          <SectionLabel>The Edge</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
            <TextReveal delay={0.1}>High ROI Meets</TextReveal> <br />
            <span className="text-gold italic">
              <TextReveal delay={0.25}>Cultural Nuance</TextReveal>
            </span>
          </h2>
          <p className="text-ivory/60 text-lg leading-relaxed max-w-md">
            We don't just take photos; we engineer visual assets that resonate deeply with the modern Indian luxury consumer, maximizing your brand's return on investment.
          </p>
          
          <div className="mt-12 md:mt-24 w-full aspect-[4/3] border border-gold/10 relative overflow-hidden group">
             <img 
               src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800" 
               alt="Studio Setup" 
               loading="lazy"
               decoding="async"
               className="w-full h-full object-cover filter grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply" />
          </div>
        </div>

        {/* Right: Grid */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className={`${i % 2 !== 0 ? 'sm:mt-24' : ''} scroll-fade-up-view h-full`}
            >
              <ScrollParallax offset={i % 2 === 0 ? 40 : -40} className="h-full">
                <SpotlightCard className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="mb-6 inline-flex p-4 border border-gold/20 bg-emerald-950/40 rounded-sm">
                       <item.icon className="text-gold w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <div className="mb-4 flex items-center gap-4">
                       <span className="text-gold/30 font-serif text-2xl">{item.id}</span>
                       <h3 className="font-serif text-2xl text-ivory group-hover:text-gold transition-colors">{item.title}</h3>
                    </div>
                    <p className="text-ivory/60 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </SpotlightCard>
              </ScrollParallax>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
