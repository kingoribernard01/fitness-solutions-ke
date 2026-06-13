import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Compass, ShieldCheck, HeartHandshake } from "lucide-react";

export default function AboutPreview() {
  const highlights = [
    {
      icon: Award,
      title: "Unyielding Standard",
      info: "Every frame we procurement-inspect is guaranteed free-wobble and mathematically balanced."
    },
    {
      icon: Compass,
      title: "Bespoke Spatial Solutions",
      info: "We never copy layouts. We draft fresh physical vectors designed dynamically around your building's environment."
    },
    {
      icon: HeartHandshake,
      title: "Decade-Long Commitment",
      info: "We act not as sales agents, but as long-term facility partners, retaining client assets' lifetime value."
    }
  ];

  return (
    <section id="about-preview" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      
      {/* Background graphic elements */}
      <div className="absolute top-[40%] right-10 w-96 h-96 rounded-full bg-amber-500/[0.01] filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core Split Screen Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Mockup Showcase of Studio/Team */}
          <div className="lg:col-span-6 relative h-[360px] md:h-[480px] rounded-[2.5rem] overflow-hidden group shadow-2xl border border-zinc-900 bg-zinc-900">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
              alt="Fitness Solutions Consulting Studio"
              className="w-full h-full object-cover grayscale contrast-125 scale-102 group-hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            {/* Fine aesthetic border over top */}
            <div className="absolute inset-0 border border-white/[0.05] pointer-events-none rounded-[2.5rem]" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent pointer-events-none" />

            {/* Float Calibration overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-zinc-950/90 backdrop-blur-md rounded-2xl border border-zinc-800 text-[8.5px] font-mono text-zinc-400 space-y-1 text-left">
              <span className="text-amber-500 uppercase font-extrabold block">STUDIO COMPOSITION GUIDELINE</span>
              <p className="leading-relaxed">A pristine leadership project consultation room in Nairobi. Architects and biomechanists examining layout floor blueprints in unified focus.</p>
            </div>
          </div>

          {/* Right Column: Mission statement and Details */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                STRATEGIC CONTEXT
              </span>
              <div className="h-px bg-zinc-800 w-16" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Architecting local fitness. <br />
                <span className="font-semibold text-zinc-100">Elevating regional standard.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Fitness Solutions Kenya was established with a singular mission: to eradicate low-grade gym imports across East Africa, replacing them with mathematically precise, acoustically balanced, and bio-tested environments. We are physical developers. We are spatial curators.
              </p>
            </div>

            <div className="h-px bg-zinc-900 w-full" />

            {/* Three Pillar Points */}
            <div className="space-y-4">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-2.5 bg-zinc-900 rounded-lg text-amber-500 shrink-0">
                      <Icon className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-zinc-100">{item.title}</h3>
                      <p className="text-zinc-400 text-xs font-light leading-relaxed">{item.info}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex items-center">
              <a 
                href="#/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors group"
              >
                <span>Read Our Mission Document</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>

          </div>

        </div>

        {/* Dynamic section indicator */}
        <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4">
          <div>PHOTOGRAPHY DIRECTION: Natural daylight exposure • Real architectural textures • Sincere facial values</div>
          <div>EMOTIONAL GOAL: Profound trust in founders • Commitment to East African commercial development</div>
        </div>

      </div>
    </section>
  );
}
