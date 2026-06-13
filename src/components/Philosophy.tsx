import React from "react";
import { Compass, Eye, ShieldCheck, Waves } from "lucide-react";

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-zinc-50 text-zinc-950 py-32 md:py-48 px-6 md:px-12 overflow-hidden border-t border-zinc-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Subtle grid accent background */}
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start relative z-10">
          
          {/* Section Marker */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-zinc-400">
              01 / Core Philosophy
            </span>
            <div className="h-px w-20 bg-zinc-300" />
            <p className="text-zinc-500 text-sm max-w-xs font-medium leading-relaxed uppercase tracking-wider">
              An unyielding commitment to physical design, human kinetics, and architectural harmony.
            </p>
          </div>

          {/* Core Statement & Two Column Breakdown */}
          <div className="lg:col-span-8 flex flex-col gap-12 md:gap-16">
            <h2 className="text-4xl md:text-6xl lg:text-[4.5rem] leading-[1.15] font-light tracking-tight text-zinc-900 font-sans">
              We do not distribute equipment. <br/>
              <span className="font-semibold text-zinc-950">We architect visceral wellness spaces.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 text-zinc-600 text-base md:text-lg font-light leading-relaxed">
              <div className="space-y-4">
                <p>
                  The world's most luxurious hotels, private estates, and commercial fitness spots do not simply mount machines in rooms. They organize sensory experiences that drive loyalty, performance, and peace of mind.
                </p>
                <p>
                  Fitness Solutions Kenya works as an extension of your architectural and development teams. We engineer the spatial layouts, study floor load dynamics, program localized acoustics, and consult on natural illumination to ensure your facility is timeless.
                </p>
              </div>

              <div className="space-y-4">
                <p>
                  Every piece of wellness hardware we select is authorized from top-tier brands like Technogym, Watson Gym, or Eleiko. This ensures that every dumbbell, biomechanic carriage, or digital dashboard satisfies global biomechanic and aesthetic metrics.
                </p>
                <div className="pt-6 border-t border-zinc-200 mt-6 flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center shrink-0">
                    <span className="text-lg" aria-hidden="true">🔑</span>
                  </div>
                  <div>
                    <h4 className="text-zinc-900 font-bold text-sm tracking-widest uppercase">The Technogym Standard</h4>
                    <p className="text-zinc-500 text-xs">Providing authorized, calibrated, and warrantied inventory.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values / Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 border-t border-zinc-200">
              <div className="space-y-2">
                <Compass className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
                <h3 className="text-zinc-900 text-xs font-bold uppercase tracking-widest pt-1">Spatial Design</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">3D volumetric computer-aided modeling for fluid athlete routing.</p>
              </div>
              <div className="space-y-2">
                <Eye className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
                <h3 className="text-zinc-900 text-xs font-bold uppercase tracking-widest pt-1">Visual Curation</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">Material textures, acoustic backings, and lighting integrations.</p>
              </div>
              <div className="space-y-2">
                <ShieldCheck className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
                <h3 className="text-zinc-900 text-xs font-bold uppercase tracking-widest pt-1">Bespoke Curation</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">Custom color coatings, leather stitch patterns, and custom sizing.</p>
              </div>
              <div className="space-y-2">
                <Waves className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
                <h3 className="text-zinc-900 text-xs font-bold uppercase tracking-widest pt-1">East Africa Reach</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">Full installation and logistical delivery in Kenya, Uganda, and Tanzania.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
