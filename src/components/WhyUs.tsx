import React from "react";
import { motion } from "framer-motion";
import { 
  History, 
  Settings, 
  MapPin, 
  HeartHandshake, 
  Compass, 
  ShieldCheck, 
  Cpu, 
  CheckCircle,
  Clock
} from "lucide-react";

export default function WhyUs() {
  const pillars = [
    {
      icon: History,
      title: "15+ Years Regional Command",
      desc: "Founded in Nairobi to eliminate compromised fitness imports. We have steered over 720 luxury commercial and state projects from initial design to active operation."
    },
    {
      icon: Cpu,
      title: "True Biomechanical Precision",
      desc: "We analyze joint loads and physical user paths. Our designs match muscle kinematics perfectly, preserving long-term structural cartilage and physical posture."
    },
    {
      icon: ShieldCheck,
      title: "Laser-Aligned Installation",
      desc: "Our installation engineers are directly trained and certified in Halmstad and Cesena. We execute complete laser calibration on centerlines for absolute safety."
    },
    {
      icon: HeartHandshake,
      title: "Uptimes Over 99%",
      desc: "We backup all client complexes with robust localized maintenance parts inventories, preventing delayed international wait times."
    },
    {
      icon: Settings,
      title: "Dynamic Tailored Aesthetics",
      desc: "Select bespoke leather stitch colors, custom-enameled weight stacks, or elegant physical frame coatings matching your company environment."
    },
    {
      icon: MapPin,
      title: "Complete Nationwide Command",
      desc: "Operating rapid response centers across Nakuru, Eldoret, Kisumu, Mombasa, and Nairobi. Anywhere in Kenya, our technicians arrive in hours."
    }
  ];

  return (
    <section id="why-solutions" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      
      {/* Structural Accent Element */}
      <div className="absolute top-[10%] left-10 w-24 h-24 border-r border-b border-zinc-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20 md:mb-28">
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              TRUST PILLARS
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              A standard of <br />
              <span className="font-semibold text-zinc-100">absolute certainty.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8 text-left space-y-4">
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
              We reject cheap imports and compromised generic biomechanics. We deliver a complete engineering promise backed by strict local SLAs, direct brand-authorized warranties, and continuous localized emergency support.
            </p>
          </div>
        </div>

        {/* Curation Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="group relative bg-zinc-950 hover:bg-zinc-900/30 p-8 rounded-3xl border border-zinc-900 transition-all duration-300 flex flex-col justify-between h-[300px] text-left"
              >
                <div>
                  <div className="p-3 bg-zinc-900 text-zinc-400 group-hover:bg-amber-500/10 group-hover:text-amber-500 rounded-2xl w-fit transition-colors duration-300">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-200 group-hover:text-white transition-colors pt-6 pb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-900 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-zinc-600">SPEC_PILLAR // 0{idx + 1}</span>
                  <div className="flex items-center gap-1 text-[9px] font-mono text-zinc-500 uppercase">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Verified SLA</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* Dynamic bottom analytics detail */}
        <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4">
          <div>METRICS STANDARD: 15+ Years East African Presence • Direct Partnership with global leading brands</div>
          <div>EMOTIONAL GOAL: Eradicate purchase friction • Establish robust technical authority</div>
        </div>

      </div>
    </section>
  );
}
