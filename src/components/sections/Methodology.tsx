import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel } from '../ui/Shared';
import { ChevronDown } from 'lucide-react';
import { ParallaxImage } from '../ui/ParallaxImage';

const steps = [
  {
    number: "01",
    label: "Strategy",
    title: "Consultation",
    desc: "Every masterpiece begins with a conversation. We dive deep into your brand DNA to establish a narrative that resonates. Through immersive moodboarding and strategic positioning, we define the visual language of your project before a single lens is polished.",
    tags: ["Moodboarding", "Brand Strategy"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmF2bbqpS5jD4ePJx9jBm7y-wMiD8yf_7z1yHWgB3kiFCVkT4Q2d0L3uh_EinAObqWvnv0HPXJ9AToM8Nbf-TlfPeLikOxmFfYDh8CmPGXGqy0QrFTGU3YMr5jUtlmb-PdFSPcF8mCyacUpNMPq3me-2bscYX3djVronX_-5GSL_JaQl5vOvh-jytzSGgMzSV8EoNxeeTeZ7_1UmVBb-ufAVUUpe_mESZLwAHOIx9JRcowUX4lFLj8lsMADkqiobmxjr6RZ0RQGr46"
  },
  {
    number: "02",
    label: "Technicals",
    title: "Planning",
    desc: "Precision is the foundation of luxury. We conduct rigorous site surveys and develop intricate lighting plots tailored to each location. By solving technical challenges in the pre-production phase, we ensure the shoot day is dedicated entirely to creative excellence.",
    tags: ["Site Scouting", "Lighting Plots"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0_yrOPVtonAL8nq0KOpzYOSjNOvqLuXi6eWefpgfizwY9BHo6c29Mfz7kM8QOqXZLTryl4vkHpb62YRWF1YrhgDUJ2yA7bBhRZr7y6p9LqXzbd0nBNF8CNv8bNFrFPlsrEQVFf0NjdstX569x_khHBAm3S7mgmUunwUPNJuG6M0MG9pfwNTC0Q5e5b64J6uuvI-fh9KqgjlomtGidmFafHyLJHAWLktDlH5CxUfUkzvOC5EqdTxr7CSsPD8FO-RCMW7KOpXTFxfoq"
  },
  {
    number: "03",
    label: "Execution",
    title: "Production",
    desc: "Where the vision takes form. Our world-class crew utilizes state-of-the-art cinema equipment to capture your story with breathtaking clarity. Every frame is treated as a piece of art, directed with an editorial eye for detail and an unwavering commitment to quality.",
    tags: ["On-Set Direction", "8K Capture"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoT_JIxuFIMT7qtLRmIdzQ9SplhzlzfG8G4jM3bzUoQ4kl8m-unFmdgy1bBpKETpzJN5LzwiS9lGKEYYRPccxc6PJTTbhAS8ZCjGsVH5ITZdwUjIIuXKTKlV27ezTSZ2qffUsVcnwSgG6w6m7OJLFvZpa4n5cL-pkGYQFuAfd777A7fQwnw_3eJayE6NGNXB0zIoNv-LtQVzFfy0IIWtkMrTnFdPg0ACWYM5ADCbU_NMO5QDZlDmJbCFkuirFAjjIisiIcMrltfWVj"
  },
  {
    number: "04",
    label: "Polishing",
    title: "Delivery",
    desc: "The final alchemy. Our post-production team applies proprietary color science and meticulous retouching to ensure every asset is flawless. We deliver a cohesive suite of content optimized for every platform, from high-resolution print to vertical social narratives.",
    tags: ["Color Science", "VFX & Grading"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKczgP2myIgHNisalACkVl9jLLmWt4vkN7IGkEWm0E-hVFtaARKquKEwDOsS05aQuqsTfDITV6yGMM2-pKRtok_NG9BpsKT6VpsqIr1ojlNfkH1-sGGTc-dfZw4Y0curvdF5bp9m9TxwBFS-EYCPobn5fI5q_hlqTPc1OL6pN7HPrmlzEWBn1ZjGGj7M-Ci0Bt8BL3chDsnhRZKmqIc0NNEkWg8LtbYUDennK6O2k1wNOSMNXGKVK6xjtSCuAKZsVVtpUml0BDbG3x"
  }
];

export const Methodology = () => {
  return (
    <section id="methodology" className="relative bg-emerald-950 overflow-hidden">
      {/* Hero Header for Methodology */}
      <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30 grayscale">
          <ParallaxImage 
            alt="High-end Studio" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0NafsEB6MZJqbo-AadObpt2at7RfhGeEqJqnjwitbpeai-LF9Kirz_ZyNc_t_IY_duZyVFVgS4uVDZy1xYVKkcThCPiN7RJeNjCidSYCYzcCF_six1PzHSpmBB7Q6ML6st4AVZXv07jCVya5EsLmGCBC4hv8n-zA6Q-Idrrb5Mf6urDMHFxmbOAZTr98VsoIDHPyFMfJFNnfK21Tita4Wm5FVYPYgLr_wsrpXETSxfZ0SGqUTNw5hHWalaQOYcTlhzv2VatKMUg0D"
            speed={0.25}
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-emerald-950/80 to-emerald-950 pointer-events-none z-10"></div>
        <div className="relative z-10 text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-sans text-[10px] uppercase tracking-[0.4em] text-gold mb-6 block font-bold"
          >
            The Architectural Blueprint
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-5xl md:text-8xl text-ivory max-w-4xl mx-auto"
          >
            Our Methodology
          </motion.h2>
        </div>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <ChevronDown size={32} className="text-gold/50" />
        </motion.div>
      </div>

      {/* Steps Content */}
      <div className="py-32 relative">
        <div className="cinematic-glow absolute top-0 left-0 w-full h-full pointer-events-none opacity-40"></div>
        <div className="max-w-7xl mx-auto px-6 space-y-40 md:space-y-64">
          {steps.map((step, i) => (
            <div key={step.number} className="grid md:grid-cols-12 gap-12 md:gap-24 items-center">
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={i % 2 === 0 ? "md:col-span-5 md:order-1" : "md:col-span-5 md:order-2"}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-serif text-gold text-2xl italic">{step.number}</span>
                  <div className="w-8 h-[1px] bg-gold/30" />
                  <span className="font-sans text-[10px] text-gold/60 tracking-widest uppercase font-bold">{step.label}</span>
                </div>
                <h3 className="font-serif text-4xl md:text-6xl text-ivory mb-8">{step.title}</h3>
                <p className="font-sans text-ivory/60 text-lg md:text-xl mb-12 leading-relaxed">
                  {step.desc}
                </p>
                <div className="flex flex-wrap gap-4">
                  {step.tags.map(tag => (
                    <span key={tag} className="px-5 py-2 bg-emerald-900/40 border border-gold/10 text-gold text-[10px] uppercase tracking-widest font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={i % 2 === 0 ? "md:col-span-7 md:order-2" : "md:col-span-7 md:order-1"}
              >
                <div className="relative group gold-gradient-border p-[1px] rounded-sm overflow-hidden aspect-video">
                  <ParallaxImage 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full h-full filter brightness-75 transition-all duration-700 group-hover:brightness-95"
                    speed={0.12}
                    zoom={1.15}
                  />
                  <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
