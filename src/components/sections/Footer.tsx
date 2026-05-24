import React from 'react';
import { Instagram, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';
import { GoldDivider } from '../ui/Shared';
import { Logo } from '../ui/Logo';
import { Magnetic } from '../ui/Magnetic';

export const Footer = () => {
  return (
    <footer className="pt-24 pb-12 px-6 bg-emerald-950/80 border-t border-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 mb-20">
          
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <Logo className="w-10 h-10" />
              <h2 className="font-serif text-3xl text-gold-gradient">MARVELOUS MEDIA</h2>
            </div>
            <p className="text-ivory/50 text-sm leading-relaxed max-w-xs mb-8">
              Transforming eCommerce products into luxury icons through cinematic photography and award-winning creative direction.
            </p>
            <div className="flex gap-6">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <Magnetic key={i} intensity={0.3} tolerance={30}>
                  <a href="#" className="flex p-2 text-ivory/30 hover:text-gold transition-colors duration-300">
                    <Icon size={20} strokeWidth={1.5} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold mb-8">Services</h4>
            <ul className="space-y-4">
              {['Photography', 'Video Reels', 'eCommerce', 'Ad Campaigns', 'Retouching'].map(item => (
                <li key={item}>
                  <a href="#" className="text-ivory/40 hover:text-ivory text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold mb-8">Company</h4>
            <ul className="space-y-4">
              {['Portfolio', 'Our Process', 'Pricing', 'Studio', 'Journal'].map(item => (
                <li key={item}>
                  <a href="#" className="text-ivory/40 hover:text-ivory text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold mb-8">Connect</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail size={16} className="text-gold mt-1" />
                <span className="text-ivory/40 text-sm">hello@marvelous.media</span>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={16} className="text-gold mt-1" />
                <span className="text-ivory/40 text-sm">Studio 701, Signature Tower<br />Bandra West, Mumbai 400050</span>
              </li>
            </ul>
          </div>

        </div>

        <GoldDivider className="mb-12 opacity-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-ivory/20">
            © 2026 Marvelous Media Production. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-ivory/20 hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-ivory/20 hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
