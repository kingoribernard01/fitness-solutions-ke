import React, { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const phoneNumber = "254701165550"; // Primary business lead line
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hello%20Fitness%20Solutions%2C%20I%20would%20like%20to%20request%20a%20consultation%20for%20my%20wellness%20space.`;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3 font-sans">
      {/* Dynamic Slide-in greeting banner */}
      <AnimatePresence>
        {(!isOpen && hovered) && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-zinc-900 border border-zinc-800 text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 max-w-[240px] text-left"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <div className="text-[11px] leading-tight font-medium">
              <span className="text-zinc-400 block uppercase tracking-widest text-[9px] font-bold">Live Advisor</span>
              <span className="text-zinc-200">How can we help you today?</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Interactive Action Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-zinc-90 w-[320px] bg-zinc-950 border border-zinc-900 p-6 rounded-[2rem] shadow-2xl space-y-4 text-left overflow-hidden relative"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="absolute right-0 bottom-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">Fitness Solutions</h4>
                  <span className="text-[10px] text-zinc-500 font-mono">EST. TIME: &lt; 5MINS</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors p-1"
                aria-label="Close message window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-zinc-400 leading-relaxed">
                Connect directly with our lead spatial designer & equipment advisor to discuss your architectural or equipment specifications.
              </p>
              <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1.5">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono block">Direct lines:</span>
                <div className="text-xs font-semibold text-zinc-200 space-y-1 font-mono">
                  <div className="flex justify-between">
                    <span>TEL 1:</span>
                    <a href="tel:+254701165550" className="hover:text-amber-500 text-teal-400">+254 701 165 550</a>
                  </div>
                  <div className="flex justify-between">
                    <span>TEL 2:</span>
                    <a href="tel:+254721638968" className="hover:text-amber-500 text-teal-400">+254 721 638 968</a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-center text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/15"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Start WhatsApp Chat</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 pointer-events-auto ${
          isOpen 
            ? "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800" 
            : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 glow-emerald"
        }`}
        aria-label="Contact via WhatsApp"
      >
        {isOpen ? (
          <X className="w-6 h-6 animate-spin-fast" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-zinc-950"></span>
            </span>
          </div>
        )}
      </motion.button>
    </div>
  );
}
