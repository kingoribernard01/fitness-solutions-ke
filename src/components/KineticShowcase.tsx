import React, { useState } from "react";
import HeroText from "./ui/hero-shutter-text";
import { Sparkles, Trophy, BrainCircuit, RefreshCw } from "lucide-react";

export default function KineticShowcase() {
  const words = [
    { text: "PERFORM", label: "Athletic Kinetics", icon: Trophy, desc: "Calibrated feedback and low-momentum resistance modules engineered for peak human efficiency." },
    { text: "WELLNESS", label: "Sensory Balance", icon: Sparkles, desc: "Integration of daylight ratios, acoustic isolation, and natural wood textures." },
    { text: "ENGINEER", label: "Structural Layout", icon: BrainCircuit, desc: "Acoustic floor absorption, computerized spatial 3D blueprinting, and expert load calculations." }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-zinc-950 text-white min-h-screen py-32 flex flex-col justify-center overflow-hidden border-t border-zinc-900">
      {/* Immersive Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-amber-500/5 filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column: Descriptive content */}
        <div className="lg:col-span-4 space-y-8 flex flex-col justify-center text-left">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              01.5 / Kinetic Typography
            </span>
            <div className="h-px w-16 bg-neutral-800" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
              The language of <br/>
              <span className="font-semibold text-white">refined physics.</span>
            </h2>
            <p className="text-zinc-400 text-sm font-light leading-relaxed">
              Interact with our hardware concepts. Every shutter split-second animation mimics the mechanical precision of heavy-duty calibration pulleys, customized load bars, and digital screens.
            </p>
          </div>

          {/* Interactive controls */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-semibold tracking-wider text-zinc-500 block">Select Concept Mode</label>
            <div className="space-y-2">
              {words.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeIndex === index;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                      isActive
                        ? "border-amber-500 bg-amber-500/5 text-white"
                        : "border-zinc-900 bg-zinc-950 hover:border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-amber-500' : 'text-zinc-500'}`} />
                      <div className="text-left">
                        <p className="text-xs font-bold uppercase tracking-wider leading-none mb-1">{item.text}</p>
                        <p className="text-[10px] text-zinc-500">{item.label}</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-600">/ 0{index + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 bg-zinc-900/30 border border-zinc-900 rounded-xl">
            <p className="text-zinc-400 text-xs font-light leading-relaxed">
              <span className="font-bold text-zinc-200">Current concept:</span> {words[activeIndex].desc}
            </p>
          </div>
        </div>

        {/* Right column: Embeds the HeroText with specified active text */}
        <div className="lg:col-span-8 relative h-[450px] md:h-[600px] border border-zinc-900 rounded-[2.5rem] overflow-hidden bg-zinc-950/80 shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
          {/* Subtle glow rim around the showcase */}
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-white/[0.01] via-transparent to-white/[0.01] pointer-events-none" />
          
          <HeroText text={words[activeIndex].text} />
        </div>

      </div>
    </section>
  );
}
