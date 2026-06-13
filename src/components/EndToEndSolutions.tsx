import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Compass, 
  Map, 
  Layers, 
  Settings, 
  Hammer, 
  HeartHandshake, 
  Wrench, 
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function EndToEndSolutions() {
  const steps = [
    {
      num: "01",
      title: "Consultation & Feasibility",
      icon: Compass,
      desc: "We analyze your footprint, structural load limits, demographic targets, and aesthetic parameters. Before a single machine is chosen, we evaluate the spatial math.",
      detail: "In-situ acoustic testing, moisture level assessments, and target audience demographic velocity modeling."
    },
    {
      num: "02",
      title: "Strategic Facility Planning",
      icon: Map,
      desc: "Our architectural experts generate optimized physical traffic layouts. We establish clear line-of-sight configurations and maximize safety margins around high-duty zones.",
      detail: "Zoning matrices, user flow vectors, and optimal ambient lighting natural direction planning."
    },
    {
      num: "03",
      title: "Bespoke 3D Facility Design",
      icon: Layers,
      desc: "Using state-of-the-art computer-aided tools, we curate high-fidelity architectural rendering drafts. You will walk through the exact space digitally before commitment.",
      detail: "Complete texture mapped walk-throughs, light emission tests, custom material mockups."
    },
    {
      num: "04",
      title: "Premium Equipment Supply",
      icon: Settings,
      desc: "Direct authorized curation of world-exclusive brands. Halmstad weights, Cesena bio-benches, and custom-stitched Italian upholstery imported specifically for you.",
      detail: "Strict compliance selection matching regional voltage standards and mechanical warranties."
    },
    {
      num: "05",
      title: "Professional Installation",
      icon: Hammer,
      desc: "Our highly trained certified engineers secure, bolt, anchor, level, and calibrate every machine with surgical tolerances on absolute centerlines.",
      detail: "Concrete laser alignment, computerized motor tension matching, stress test clearances."
    },
    {
      num: "06",
      title: "Sovereign Maintenance",
      icon: HeartHandshake,
      desc: "Proactive monthly inspection schedules that entirely bypass failures. We log and optimize cable tensions, guide-rod alignments, and software telemetry.",
      detail: "Custom service intervals, biometric testing parameters, automated wear alerts."
    },
    {
      num: "07",
      title: "Elite Technical Support",
      icon: Wrench,
      desc: "A rapid-action engineering squad standby with immediate localized replacement parts. Your wellness facilities will never suffer unnecessary downtime.",
      detail: "Direct 24-hour priority escalation channels and on-site expert dispatch SLAs."
    }
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="solutions" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      
      {/* Dynamic structural frame background lines */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-zinc-900 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-zinc-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20 md:mb-28">
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              END-TO-END METHODOLOGY
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              One master key. <br />
              <span className="font-semibold text-zinc-100">From concept to handoff.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8 text-left space-y-6">
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
              We eliminate the fragmentation of using multiple contractors. Our integrated team of design, structural engineering, procurement, and emergency technicians guide you safely through every split-second blueprint coordinate.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-all text-xs font-bold uppercase tracking-wider text-zinc-200 hover:text-white group"
              >
                <span>Request Facility Blueprint Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Process Timeline/Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isHovered = hoveredIndex === index;
            return (
              <div
                key={step.num}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between h-[360px] text-left cursor-default ${
                  isHovered 
                    ? "border-amber-500 bg-amber-500/5 shadow-2xl" 
                    : "border-zinc-900 bg-zinc-950 hover:border-zinc-800"
                }`}
              >
                {/* Step Index & Icon Banner */}
                <div className="flex justify-between items-center mb-6">
                  <div className={`p-3 rounded-xl transition-colors ${
                    isHovered ? "bg-amber-500 text-zinc-950" : "bg-zinc-900 text-zinc-400"
                  }`}>
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <span className={`font-mono text-xs font-bold transition-colors ${
                    isHovered ? "text-amber-500" : "text-zinc-600"
                  }`}>
                    PHASE / {step.num}
                  </span>
                </div>

                {/* Core Copy */}
                <div className="space-y-3">
                  <h3 className={`text-lg font-bold tracking-tight transition-colors ${
                    isHovered ? "text-white animate-pulse" : "text-zinc-200"
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Deep engineering technical detail (hidden default, beautiful touch) */}
                <div className="mt-4 pt-3 border-t border-zinc-900/80">
                  <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider leading-relaxed">
                    <span className="font-extrabold text-amber-500/80 block mb-0.5">TECHNICAL SLA:</span>
                    {step.detail}
                  </div>
                </div>

              </div>
            );
          })}

          {/* Dynamic final card: CTA Block */}
          <div className="p-8 rounded-3xl border border-dashed border-zinc-800 bg-zinc-950 flex flex-col justify-between h-[360px] text-left">
            <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl w-fit">
              <Sparkles className="w-5 h-5" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-zinc-300 tracking-tight">Need a custom blueprint proposal?</h3>
              <p className="text-zinc-500 text-xs font-light">
                Our design studio is ready to model your architectural blueprints. Send us your floor measurements for a 48-hour feasibility preview.
              </p>
            </div>

            <a 
              href="#/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors cursor-pointer"
            >
              <span>Submit Floor Plan Spec</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Photography direction block */}
        <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4">
          <div>PHOTOGRAPHY INSTRUCTIONS: Engineers in tactical black branded outfits • Measuring calipers • Tablet-based CAD blueprints</div>
          <div>EMOTIONAL GOAL: Profound system confidence • Highly procedural • Clean execution guarantee</div>
        </div>

      </div>
    </section>
  );
}
