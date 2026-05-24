import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionLabel } from '../ui/Shared';
import { ChevronDown } from 'lucide-react';
import { TextReveal } from '../ui/TextReveal';

const faqs = [
  { 
    q: "How long does a typical shoot production take?", 
    a: "Standard production time is between 7-14 business days from the moment we receive your products. Priority turnaround is available for urgent campaigns."
  },
  { 
    q: "Do I need to send my products to your studio?", 
    a: "Yes, our high-end lighting and set builds are located at our central studio. We recommend using a tracked courier for shipping, and we can ship products back after the shoot if needed."
  },
  { 
    q: "What file formats do you deliver?", 
    a: "We deliver full-resolution JPEGs and PNGs in both web-ready and print formats. RAW files are generally not provided, but layered PSDs are available in our Premium tier." 
  },
  { 
    q: "How many revisions do we get?", 
    a: "Each plan comes with a set number of revision rounds (typically 2 for Starter, unlimited for Growth). Revisions cover retouching adjustments; reshoots are scoped separately."
  },
  { 
    q: "Do you handle prop sourcing and set design?", 
    a: "Absolutely. We pride ourselves on our luxury styling. Most prop sourcing is included in our Growth and Premium tiers. Special custom set builds may incur additional materials costs."
  },
  { 
    q: "Who owns the rights to the final images?", 
    a: "Once full payment is received, you granted a commercial usage license as specified in your tier. This typically includes worldwide digital and social usage. Print rights vary by contract."
  },
  { 
    q: "Can you create content specifically for Amazon?", 
    a: "Yes, we specialize in Amazon's technical requirements for Main Images (Pure White) and have an expert team for A+/EBC content design."
  },
  { 
    q: "What is your rescheduling policy?", 
    a: "Productions are booked in advance. Rescheduling within 48 hours of the shoot date may incur a small studio fee to cover lost studio time and crew preparation."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-emerald-950 border-t border-gold/5">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-6"><TextReveal delay={0.1}>Common Enquiries</TextReveal></h2>
          <p className="font-sans text-ivory/50 tracking-widest text-sm uppercase">Transparency at every stage of the creative journey.</p>
        </div>

        <div className="divide-y divide-gold/10">
          {faqs.map((faq, i) => (
            <div key={i} className="py-2">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className={`font-sans text-xs md:text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${openIndex === i ? 'text-gold' : 'text-ivory/60 group-hover:text-gold'}`}>
                  {faq.q}
                </span>
                <motion.div 
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                   <ChevronDown size={20} className={openIndex === i ? "text-gold" : "text-gold/30"} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 text-ivory/50 leading-relaxed text-base md:text-lg">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
