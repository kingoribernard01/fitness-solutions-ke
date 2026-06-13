import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Zap, Target, Activity, Star, Eye } from "lucide-react";

export default function ProductShowcase() {
  const categories = [
    {
      id: "cardio",
      title: "Respirative Longevity",
      sub: "Cardio Platforms",
      outcome: "Adaptive ground-reaction running decks that match your stride, paired with bio-telemetry interfaces tracking absolute cardiac threshold zones.",
      tag: "SENSORY DECK INTEGRATION",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=500",
      stats: { metric: "0.08s", label: "Dynamic deck tension adaptation" },
      highlight: "Halmstad Core-V Deck"
    },
    {
      id: "strength",
      title: "Biomechanical Strength",
      sub: "Overload Stations",
      outcome: "Precise unilateral weight paths engineered to distribute pressure safely across muscle insertions, avoiding strain on joint capsules.",
      tag: "COMPRESSED CAST CORES",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=500",
      stats: { metric: "24-point", label: "Structural biomechanical calibrations" },
      highlight: "Mono-link Cable Stack"
    },
    {
      id: "functional",
      title: "Stabilizer Mastery",
      sub: "Multi-axis Cable Towers",
      outcome: "Low-friction, counterbalanced pulley assemblies enabling infinite planes of resistance. Ideal for sports recovery and performance kinetics.",
      tag: "FLUID ROTATION MATRIX",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=500",
      stats: { metric: "11-gauge", label: "Carbon-reinforced columns" },
      highlight: "Infinity Axis Core"
    },
    {
      id: "freeweights",
      title: "Inertial Balance Shield",
      sub: "Solid Urethane Weights",
      outcome: "Zero-tolerance iron castings encased in triple-cured non-scrafe urethane shields. Diamond-pattern dry-grip knurled chrome handles.",
      tag: "ZERO-TOLERANCE MASS",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=500",
      stats: { metric: "±0.05g", label: "Precise weight scale calibration" },
      highlight: "Acoustic Shield Weight"
    },
    {
      id: "commercial",
      title: "Relentless Enduring Lifespans",
      sub: "Commercial Complexes",
      outcome: "Engineered specifically to survive continuous heavy-volume community usage (18+ hours daily) with zero material deformation.",
      tag: "COMMERCIAL COMPLIANCE MATRICES",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=500",
      stats: { metric: "2M+", label: "Piston cycles certified threshold" },
      highlight: "Elite Club Multi-Pres"
    },
    {
      id: "accessories",
      title: "Tactile Curation",
      sub: "Ergonomic Accessories",
      outcome: "Anti-slip medical compound grips and high-density foam rollers designed to preserve pristine hand posture and stimulate fascia release.",
      tag: "HYSTERESIS RESISTANCE TEXTURE",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=500",
      stats: { metric: "100%", label: "Hypoallergenic sanitization safe" },
      highlight: "Bespoke Grip Handles"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="showcase" className="relative bg-black text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      {/* Absolute dark void background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950 pointer-events-none" />

      {/* Cybernetic Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at center, #fff 1px, transparent 1px)`,
          backgroundSize: "24px 24px"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Apple-style intro header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block">
            INTUITIVE OUTCOME PREVIEW
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            Designed for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
              uncompromising physical outcomes.
            </span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-xl mx-auto">
            We reject the typical focus on raw iron and generic steel tubes. We design around the interaction between muscle tissue, skeleton angles, and spatial elegance.
          </p>
        </div>

        {/* Master Panel Selector Layout (Split screen) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left aspect: Interactive buttons (Apple Category Select) */}
          <div className="lg:col-span-5 space-y-3 text-left">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 font-mono block mb-2">
              Select Biological Target
            </span>
            <div className="space-y-2">
              {categories.map((cat, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                      isActive 
                        ? "border-amber-500 bg-amber-500/5 text-white shadow-lg"
                        : "border-zinc-900 bg-zinc-950/60 text-zinc-400 hover:text-zinc-200 hover:border-zinc-800"
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs uppercase font-mono tracking-widest font-extrabold text-amber-500/80">
                        {cat.sub}
                      </p>
                      <h3 className="text-base font-bold tracking-tight">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-zinc-600">/ 0{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right aspect: Breathtaking outcome product showcase mockup */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-[2.5rem] border border-zinc-900 bg-black/90 p-8 md:p-12 h-[520px] flex flex-col justify-between overflow-hidden shadow-2xl group"
              >
                {/* Simulated product photo area with heavy shadow overlay */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-0 pointer-events-none">
                  <img 
                    src={categories[activeIndex].image} 
                    alt={categories[activeIndex].title}
                    className="w-full h-full object-cover grayscale contrast-150"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </div>

                {/* Top status bar details */}
                <div className="relative z-10 flex justify-between items-start text-left">
                  <div className="space-y-1">
                    <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-[8px] font-mono tracking-widest text-zinc-400 uppercase rounded-md">
                      {categories[activeIndex].tag}
                    </span>
                    <h4 className="text-lg font-bold text-zinc-400 pt-1 font-mono uppercase tracking-wide">
                      {categories[activeIndex].highlight}
                    </h4>
                  </div>
                  <Target className="w-5 h-5 text-amber-500 stroke-[1.5]" />
                </div>

                {/* Center Copy Outcome */}
                <div className="relative z-10 space-y-4 text-left my-auto">
                  <p className="text-zinc-500 uppercase font-mono text-xs tracking-widest font-extrabold">Biological Outcome Statement // </p>
                  <blockquote className="text-xl md:text-2xl font-light text-zinc-100 leading-normal italic">
                    "{categories[activeIndex].outcome}"
                  </blockquote>
                </div>

                {/* Bottom spec metric panel */}
                <div className="relative z-10 pt-6 border-t border-zinc-900">
                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div className="space-y-0.5">
                      <span className="text-xs uppercase font-mono tracking-wider text-zinc-500 block">ENGINEERING CALIBRE</span>
                      <span className="text-xl font-bold text-white font-mono">{categories[activeIndex].stats.metric}</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs uppercase font-mono tracking-wider text-zinc-500 block">METRIC DEFINITION</span>
                      <span className="text-xs text-zinc-400 font-light">{categories[activeIndex].stats.label}</span>
                    </div>
                  </div>
                </div>

                {/* Photography direction overlay block */}
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none max-w-[200px] p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-[8px] font-mono text-zinc-500 leading-relaxed text-left">
                  <span className="text-amber-500 font-extrabold uppercase block mb-0.5">IMAGE STANDARD:</span>
                  Studio black gradient backdrop • Soft rim light catching mechanical dials • Premium tactile details.
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Dynamic section indicator */}
        <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4">
          <div>PHOTOGRAPHY DIRECTION: Extreme studio shadow contrast • Carbon values • Metallic highlight exposure</div>
          <div>EMOTIONAL GOAL: Elevate equipment into museum-grade architectural collectibles</div>
        </div>

      </div>
    </section>
  );
}
