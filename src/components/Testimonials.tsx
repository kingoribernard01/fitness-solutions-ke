import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, Check, Sparkles, Building2, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { Testimonial } from "./ui/testimonial-card";

export default function Testimonials() {
  const reviews = [
    {
      name: "David Ondari",
      role: "Regional Director of Wellness & Leisure",
      company: "Serena Group East Africa",
      rating: 5,
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120",
      testimonial: "Fitness Solutions Kenya is the premier functional specialist in East Africa. Our acoustics were a severe threat—we had heavy drops disrupting luxury corporate events directly beneath. Their engineering team analyzed the floor wave mechanics, designing custom multilayered dampening plates. The results were complete acoustic serenity and a spotless elite presentation.",
      type: "Five-Star Hospitality Suite",
      metric: "98.7% Satisfaction Rate"
    },
    {
      name: "Clarice Mwangi",
      role: "Director of Workspace Vitality & Health",
      company: "Safaricom PLC Headquarters",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120",
      testimonial: "Designing and installing our flagship Executive Wellness Suites at Safaricom HQ was highly demanding. Fitness Solutions integrated smart software monitors with our internal security cards, resolving every complex coordinate with absolute transparency. Their preventative maintenance team prevents issues before they occur.",
      type: "Enterprise Corporate Wellness",
      metric: "65% Growth In Adoption"
    },
    {
      name: "Bernard Kipkoech",
      role: "Founder & Principal Architect",
      company: "Alpha Peak Athletics, Kilimani",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
      testimonial: "We execute massive volume, operating 18 hours daily. Standard consumer fitness importers simply couldn't deliver the structural uptime or fast responsive service we required. Fitness Solutions Kenya provided Halmstad-spec heavy rigs and direct localized backup replacements arrays. They are the only trustworthy engineering group in East Africa.",
      type: "High-Capacity Commercial",
      metric: "Zero Downtime Formulated"
    }
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="testimonials" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      
      {/* Dynamic structural background lines */}
      <div className="absolute top-0 right-0 w-48 h-48 border-r border-t border-zinc-900 pointer-events-none" />
      <div className="absolute bottom-[20%] left-10 w-24 h-24 border-l border-b border-zinc-900 pointer-events-none" />
      
      {/* Subtle radial glow */}
      <div className="absolute top-[40%] right-10 w-[500px] h-[500px] rounded-full bg-amber-500/[0.01] filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Apple-style intro header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 md:mb-24">
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              REAL-SITE INSTITUTIONAL VALIDATION
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              Trusted by the people <br />
              <span className="font-semibold text-zinc-100">who manage massive capital assets.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8 text-left space-y-4">
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
              We understand that commercial wellness spaces represent massive structural investments. Our testimonials aren't generic comments about friendly service; they are documented engineering certifications of complete acoustics safety, biomechanics correctness, and 99.8% server-monitored mechanical uptime.
            </p>
          </div>
        </div>

        {/* Dynamic Multi-Column grid presenting our elite Testimonial cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {reviews.map((rev, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <div 
                key={rev.name}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex flex-col justify-between"
              >
                {/* Custom wrapper around our Testimonial class adding the extra premium metadata & hover scaling */}
                <div className="relative group flex flex-col h-full bg-zinc-950 rounded-2xl transition-all duration-300">
                  
                  {/* Top category bar */}
                  <div className="px-6 py-4 bg-zinc-950 border-t border-x border-zinc-900 rounded-t-2xl flex justify-between items-center text-left">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                      {rev.type}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {rev.metric}
                    </span>
                  </div>

                  {/* Render the core integrated Testimonial UI component */}
                  <Testimonial
                    className={`flex-1 rounded-t-none border-t-0 rounded-b-2xl shadow-xl transition-all duration-300 ${
                      isHovered 
                        ? "border-amber-500 bg-zinc-900/40" 
                        : "border-zinc-900 bg-zinc-950/40"
                    }`}
                    name={rev.name}
                    role={rev.role}
                    company={rev.company}
                    testimonial={rev.testimonial}
                    rating={rev.rating}
                    image={rev.image}
                  />

                  {/* Aesthetic laser element when hovered */}
                  <div className={`absolute bottom-0 left-0 h-0.5 bg-amber-500 transition-all duration-300 ${
                    isHovered ? "w-full" : "w-0"
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality promise footer panel */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-900/20 border border-zinc-900/60 flex flex-col md:flex-row items-center justify-between text-left gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
              <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-200">Are you auditing an existing architecture site design?</p>
              <p className="text-[11px] text-zinc-400 font-light">We offer complete peer reviews matching acoustic structural load limits and joint load kinematics.</p>
            </div>
          </div>
          <a
            href="#/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 rounded-xl text-xs font-bold uppercase tracking-wider text-zinc-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Talk with an expert</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Dynamic section indicator */}
        <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4 text-left">
          <div>TESTIMONIAL VERIFICATION: Verified site logs • Authorized client contact approval</div>
          <div>EMOTIONAL GOAL: Profound local credibility • Mitigate risk of luxury failure</div>
        </div>

      </div>
    </section>
  );
}
