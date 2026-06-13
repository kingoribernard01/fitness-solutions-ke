import React from "react";
import { Award, ShieldAlert, Cpu, Sparkles } from "lucide-react";

interface PremiumBrand {
  name: string;
  country: string;
  specialty: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

export default function CuratedBrands() {
  const premiumBrands: PremiumBrand[] = [
    {
      name: "Technogym",
      country: "Italy",
      specialty: "Biomedical & Digital Integration",
      description: "Crafted in Cesena, Italy. The undisputed gold standard for luxury hotels, Olympic villages, and elite high-rises. Seamlessly syncs biometric metrics directly on personalized glass panels.",
      icon: Cpu,
      tag: "OFFICIAL PARTNER"
    },
    {
      name: "Watson Gym",
      country: "United Kingdom",
      specialty: "Indestructible Custom Precision",
      description: "Machined in England from heavy-gauge industrial steel. Features hand-stitched English leathers and custom color-coat arrangements. Iconic heavy-duty dumbbells and custom platform racks.",
      icon: Sparkles,
      tag: "BESPOKE MASTER CO-DISTRIBUTOR"
    },
    {
      name: "Eleiko",
      country: "Sweden",
      specialty: "Olympic Weightlifting Standard",
      description: "Forged in Halmstad, Sweden since 1957. Sourced from high-tensile Swedish steel with legendary spin performance bar bushings. Standard choice for prestigious university centers.",
      icon: Award,
      tag: "AUTHORIZED IMPORTER"
    },
    {
      name: "Keiser",
      country: "United States",
      specialty: "Pneumatic Fluid Resistance",
      description: "Engineered in Ohio, USA. Employs pressurized nitrogen pistons to deliver pure muscle resistance without momentum stress. The standard chosen by supercars of fitness clubs and sports biomechanic centers.",
      icon: ShieldAlert,
      tag: "AUTHORIZED SPECIALIST"
    }
  ];

  return (
    <section id="brands" className="relative bg-zinc-950 text-white py-32 px-6 md:px-12 border-t border-zinc-900 overflow-hidden">
      
      {/* Absolute background accent elements */}
      <div className="absolute top-[10%] left-[-150px] w-[500px] h-[500px] rounded-full bg-amber-500/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-150px] w-[500px] h-[500px] rounded-full bg-blue-500/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500">
              04 / Direct Brand Association
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white font-sans max-w-2xl">
              Curation matters. <br/>
              <span className="font-semibold text-white">We source the world's finest.</span>
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
            We bypass middlemen. Fitness Solutions Kenya maintains direct legal authorization with global manufacturers to offer genuine warranties, firmware support, and original calibration.
          </p>
        </div>

        {/* Premium Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {premiumBrands.map((brand, i) => {
            const Icon = brand.icon;
            return (
              <div
                key={i}
                className="group relative rounded-[2.25rem] bg-zinc-900/30 border border-zinc-900 p-8 lg:p-12 flex flex-col justify-between transition-all duration-500 hover:border-zinc-800 hover:bg-zinc-900/50"
              >
                {/* Visual Glow Highlight */}
                <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="space-y-6">
                  {/* Top segment */}
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-widest font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded">
                        {brand.tag}
                      </span>
                      <p className="text-zinc-400 text-xs font-semibold tracking-wider pt-2">
                        {brand.specialty}
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-amber-500 group-hover:border-amber-500/20 transition-all duration-300">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>
                  </div>

                  {/* Brand Brand Name */}
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold tracking-tight text-white group-hover:text-amber-500 transition-colors duration-300 flex items-baseline gap-2">
                      <span>{brand.name}</span>
                      <span className="text-xs text-zinc-500 font-light font-mono uppercase">/ {brand.country}</span>
                    </h3>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed">
                      {brand.description}
                    </p>
                  </div>
                </div>

                {/* Micro Details */}
                <div className="pt-8 border-t border-zinc-800/80 mt-8 flex justify-between items-center text-xs text-zinc-500">
                  <span>Guaranteed Original Manufacturer Warranty</span>
                  <span className="font-mono text-[10px]">EAST AFRICA REPLACEMENT</span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Brand Association statement */}
        <div className="mt-16 bg-gradient-to-r from-zinc-900/40 via-zinc-900/20 to-transparent border border-zinc-900 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
              <span className="text-lg">🛡️</span>
            </div>
            <div>
              <h4 className="text-white text-sm font-bold tracking-wider uppercase">Absolute Calibration Certification</h4>
              <p className="text-zinc-500 text-xs">All hardware assemblies undergo 12-point athletic calibration audits upon spatial install.</p>
            </div>
          </div>
          <a href="#/contact" className="px-6 py-3 rounded-full border border-zinc-800 bg-zinc-950 text-white text-xs font-bold tracking-widest uppercase transition-colors hover:border-amber-500/20 hover:text-amber-400">
            Request Equipment Guide
          </a>
        </div>

      </div>
    </section>
  );
}
