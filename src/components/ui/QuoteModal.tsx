import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal = ({ isOpen, onClose }: QuoteModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-emerald-950/80 backdrop-blur-md z-50 py-4"
          />

          {/* Modal Content */}
          <div className="fixed inset-0 z-[51] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-emerald-900 border border-gold/20 p-8 md:p-12 w-full max-w-2xl relative pointer-events-auto max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-gold/60 hover:text-gold transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mb-12 text-center">
                <h3 className="font-serif text-4xl md:text-5xl text-gold-gradient mb-6">Request a Quote</h3>
                <p className="text-ivory/60 font-sans max-w-md mx-auto leading-relaxed">
                  Detail your vision, and our cinematic directors will craft a bespoke proposal tailored to your brand's ambitions.
                </p>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-widest text-gold/80 block">First Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-emerald-950/50 border border-gold/20 p-4 text-ivory focus:outline-none focus:border-gold transition-colors placeholder:text-ivory/20"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-widest text-gold/80 block">Last Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-emerald-950/50 border border-gold/20 p-4 text-ivory focus:outline-none focus:border-gold transition-colors placeholder:text-ivory/20"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest text-gold/80 block">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-emerald-950/50 border border-gold/20 p-4 text-ivory focus:outline-none focus:border-gold transition-colors placeholder:text-ivory/20"
                    placeholder="jane@company.com"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest text-gold/80 block">Estimated Budget</label>
                  <select 
                    required
                    defaultValue=""
                    className="w-full bg-emerald-950/50 border border-gold/20 p-4 text-ivory focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option value="" disabled>Select Budget Range</option>
                    <option value="1k-3k">₹1,00,000 - ₹3,00,000</option>
                    <option value="3k-10k">₹3,00,000 - ₹10,00,000</option>
                    <option value="10k-25k">₹10,00,000 - ₹25,00,000</option>
                    <option value="25k+">₹25,00,000+</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest text-gold/80 block">Project Details</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-emerald-950/50 border border-gold/20 p-4 text-ivory focus:outline-none focus:border-gold transition-colors resize-none placeholder:text-ivory/20"
                    placeholder="Tell us about your product, timeline, and creative vision..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gold text-emerald-950 font-bold py-5 mt-4 uppercase tracking-[0.2em] text-sm hover:bg-gold-light transition-colors"
                >
                  Submit Request
                </motion.button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
