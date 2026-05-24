import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel } from '../ui/Shared';

const steps = [
  { 
    id: '01', 
    title: 'Consultation', 
    desc: 'Alignment call to understand your brand identity, goals, and visual direction.',
    details: ['Brand Audit', 'Goal Setting', 'Asset Inventory']
  },
  { 
    id: '02', 
    title: 'Creative Planning', 
    desc: 'Developing moodboards, shot lists, styling concepts, and prop sourcing.',
    details: ['Moodboarding', 'Shotlist Finalization', 'Set Design']
  },
  { 
    id: '03', 
    title: 'Shoot Production', 
    desc: 'Executing the high-end production in our studio with expert lighting and styling.',
    details: ['Product Styling', 'Lighting Wizardry', 'Directing']
  },
  { 
    id: '04', 
    title: 'Editing & Delivery', 
    desc: 'Surgical retouching, color grading, and final asset preparation for all platforms.',
    details: ['High-End Retouching', 'Color Grading', 'Quality Control']
  },
];

export const Process = () => {
  return (
    <section id="process" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <SectionLabel>Roadmap</SectionLabel>
          <h2 className="font-serif text-4xl md:text-6xl text-ivory">The <span className="text-gold italic">Marvelous</span> Workflow</h2>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="hidden lg:block absolute top-[60px] left-0 w-full h-[1px] bg-gold/10 -z-0" />
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="hidden lg:block absolute top-[60px] left-0 w-full h-[1px] bg-gold origin-left -z-0 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
          />

          <div className="grid lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group"
              >
                <div className="flex items-center gap-6 mb-12">
                   <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center bg-emerald-950 font-serif text-2xl text-gold group-hover:bg-gold group-hover:text-emerald-950 transition-all duration-500 shadow-xl">
                     {step.id}
                   </div>
                   <div className="lg:hidden h-[1px] flex-1 bg-gold/20" />
                </div>
                
                <h3 className="font-serif text-2xl text-ivory mb-4 group-hover:text-gold transition-colors">{step.title}</h3>
                <p className="text-ivory/50 text-sm leading-relaxed mb-6">{step.desc}</p>
                
                <ul className="space-y-2">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-ivory/30">
                      <div className="w-1 h-1 bg-gold/40 rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-emerald-800/10 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
};
