import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionLabel, GoldButton } from '../ui/Shared';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Check } from 'lucide-react';
import { TextReveal } from '../ui/TextReveal';
import { Magnetic } from '../ui/Magnetic';
import { QuoteModal } from '../ui/QuoteModal';

const plans = [
  {
    name: 'Starter',
    price: '₹1,49,900',
    desc: 'Perfect for small D2C brands starting their luxury journey.',
    features: ['10 High-End Product Photos', '2 Creative Concepts', '1 Product Reel (15s)', '10-Day Delivery', '2 Revision Rounds', 'Personal Usage License'],
    popular: false,
  },
  {
    name: 'Growth',
    price: '₹2,99,900',
    desc: 'Our most popular tier for rapidly scaling commerce brands.',
    features: ['25 High-End Product Photos', '5 Creative Concepts', '3 Product Reels (30s)', '7-Day Delivery', 'Unlimited Revisions', 'Commercial Usage License', 'eCommerce Meta Infographics'],
    popular: true,
  },
  {
    name: 'Premium',
    price: '₹5,99,900+',
    desc: 'A full-service production for established luxury brands.',
    features: ['60+ High-End Product Photos', 'Custom Creative Direction', '6 High-Production Reels', 'Priority Delivery (3-5 days)', 'Dedicated Project Manager', 'Full Agency Rights', 'CGI Product Modeling'],
    popular: false,
  },
];

export const Pricing = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="pricing" className="py-32 px-6 relative overflow-hidden bg-emerald-950/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <SectionLabel className="items-center">Investment</SectionLabel>
          <h2 className="font-serif text-4xl md:text-6xl text-ivory mt-4">
            <TextReveal delay={0.1}>Choose Your Tier</TextReveal>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="relative flex flex-col h-full z-10"
            >
              <SpotlightCard
                intensity={plan.popular ? 0.18 : 0.08}
                className={`flex flex-col h-full p-10 transition-all duration-500 relative overflow-visible ${
                  plan.popular 
                    ? 'border-gold shadow-[0_0_35px_rgba(197,160,68,0.25)] bg-emerald-900/35 backdrop-blur-md rounded-2xl md:scale-105 md:-translate-y-2' 
                    : 'border-white/5 bg-emerald-950/40 backdrop-blur-md hover:border-gold/50 rounded-2xl'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-max">
                     <div className="bg-gold text-emerald-950 text-[10px] font-bold uppercase py-1.5 px-6 tracking-[0.2em] rounded-full shadow-lg">
                        Most Popular
                     </div>
                  </div>
                )}

                <div className="flex-grow flex flex-col h-full pt-2">
                  <div className="mb-8">
                    <h3 className={`font-serif text-3xl mb-2 ${plan.popular ? 'text-gold' : 'text-ivory'}`}>
                      {plan.name}
                    </h3>
                    <p className="text-ivory/50 text-sm mb-8 leading-relaxed min-h-[40px]">
                      {plan.desc}
                    </p>
                    <div className="mb-6 flex items-baseline gap-1">
                      <span className="text-4xl lg:text-5xl font-serif text-gold tracking-tight">{plan.price}</span>
                      <span className="text-ivory/40 text-sm">/shoot</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-12 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-ivory/70 hover:text-ivory transition-colors duration-300">
                        <span className="mt-0.5 flex items-center justify-center text-gold">
                          <Check size={16} strokeWidth={3} />
                        </span>
                        <span className="text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Magnetic intensity={0.15}>
                      <div className="w-full">
                        <GoldButton 
                          onClick={() => setIsModalOpen(true)}
                          variant={plan.popular ? 'filled' : 'outline'} 
                          className={`w-full flex justify-center py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 ${
                            plan.popular 
                              ? 'shadow-[0_0_20px_rgba(197,160,68,0.15)] group-hover:shadow-[0_0_30px_rgba(197,160,68,0.35)]'
                              : 'hover:border-gold hover:text-gold'
                          }`}
                        >
                          Enquire Now
                        </GoldButton>
                      </div>
                    </Magnetic>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
