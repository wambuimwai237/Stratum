'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Mail, Phone } from 'lucide-react';

export default function ContactUs({ isOpen, onClose }) {
  const whatsappLink = `https://wa.me/254714777365?text=Hello%20Caroline,%20I'd%20like%20to%20discuss%20a%20project%20with%20Stratum%20Solutions.`;
  const emailLink = 'mailto:mwaicaroline5@gmail.com';
  const callLink = 'tel:0714777365';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
              className="w-full max-w-lg bg-[#141210] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl pointer-events-auto relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-terracotta/10 rounded-full blur-[80px] -z-10" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full text-cream/50 hover:text-cream hover:bg-white/5 transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              <div className="mb-10 text-center">
                <span className="text-xs uppercase tracking-widest text-terracotta font-semibold mb-3 block">Get In Touch</span>
                <h2 className="font-serif text-4xl font-bold text-cream">Let's connect.</h2>
                <p className="text-cream/50 mt-3 text-sm">Select your preferred way to reach out to me.</p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  className="group flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-terracotta/40 hover:bg-terracotta/10 transition-all font-medium text-cream"
                >
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-terracotta group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white transition-all">
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <span className="block text-lg">WhatsApp</span>
                    <span className="text-sm text-cream/50">Chat for a quick response</span>
                  </div>
                </a>

                <a
                  href={emailLink}
                  className="group flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-nude/40 hover:bg-nude/10 transition-all font-medium text-cream"
                >
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-nude group-hover:scale-110 group-hover:bg-nude group-hover:text-white transition-all">
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className="block text-lg">Email</span>
                    <span className="text-sm text-cream/50">mwaicaroline5@gmail.com</span>
                  </div>
                </a>

                <a
                  href={callLink}
                  className="group flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-cream/20 hover:bg-white/10 transition-all font-medium text-cream"
                >
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-cream/80 group-hover:scale-110 group-hover:bg-cream group-hover:text-bg transition-all">
                    <Phone size={22} />
                  </div>
                  <div>
                    <span className="block text-lg">Call</span>
                    <span className="text-sm text-cream/50">0714 777 365</span>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
