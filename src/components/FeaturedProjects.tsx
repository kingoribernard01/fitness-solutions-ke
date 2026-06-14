import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Building, MapPin, Trophy, ShieldCheck, HelpCircle } from "lucide-react";

export default function FeaturedProjects() {
  const projects = [
    {
      id: "serena",
      category: "LUXURY HOTEL GYM",
      title: "Serena Sanctuaries & Wellness Club",
      location: "Nairobi, Central Suite",
      story: "Reimagined the flagship guest wellness facility by seamless orchestration of elite bio-calibrated strength machines alongside bespoke warm-ash hardwood panels. We custom designed high-density acoustic backing layers beneath the cardio deck to ensure complete sound-wave isolation from the premium bridal ballrooms underneath.",
      results: [
        "100% physical sound dampening verification",
        "Hospitality Guest Wellness KPI upgraded to 98.7%",
        "Over 450 new high-paying local corporate members onboarded"
      ],
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "safaricom",
      category: "CORPORATE WELLNESS CENTRE",
      title: "Safaricom HQ Executive Vitality Hub",
      location: "Nairobi, Westlands HQ",
      story: "Designed and executed a modern physical and mental rest station. The layout features customized reactive treadmills with corporate diagnostic smart displays and a specialized natural air filter environment designed to reduce fatigue and augment mental clarity during extreme active recovery breaks.",
      results: [
        "65% employee activation and wellness hub adoption",
        "Integrated dual-redundancy SLA maintenance contract",
        "Advanced digital diagnostic screens synced to active wrist-tags"
      ],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "alpha-peak",
      category: "COMMERCIAL FITNESS TEMPLE",
      title: "Alpha Elite Athletic Temple",
      location: "Kilimani, Commercial Core",
      story: "A brutalist yet pristine high-performance 600m² training complex designed for extreme duty. This project required precise floor weight load calculations and customized high-impact rubber platform installations with certified concrete anchors constructed for 180kg Olympic dropped lifts.",
      results: [
        "Pre-launch membership allocation sold out in 45 days",
        "Integrated computerized floor ventilation and aroma therapy systems",
        "Zero equipment maintenance downtime logged in 18 months"
      ],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "academy",
      category: "SCHOOL SPAN SPORTS DOME",
      title: "International Academy Athletic Suite",
      location: "Tigoni, Sports Dome Base",
      story: "Optimized a comprehensive athletic physical training room for future elite athletes. Installed highly robust joint-safe machines with customized resistance cams designed to safely support growing skeletal joints while providing high neurological development feedback.",
      results: [
        "Gold-standard safety certification and technical clearance",
        "Accommodates up to 180 student-athletes daily",
        "0 injuries reported since immediate operational handoff"
      ],
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "solitaire",
      category: "APARTMENT SKYWELLNESS LOUNGE",
      title: "The Solitaire Heights Rooftop Spa Gym",
      location: "Kileleshwa Luxury Heights",
      story: "Constructed an immersive glass-enclosed physical penthouse sanctuary overlooking the capital skyline. The structural layout uses spatial weight balancing matrices and premium powder-coated frames to defend equipment from natural rooftop humidity and UV exposure.",
      results: [
        "Property pre-sales velocities increased by 35% in 60 days",
        "Minimal footprint design using dynamic dual-function cable pulleys",
        "Acoustic composite plates placed under structural beams"
      ],
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      
      {/* Dynamic background lighting */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-amber-500/[0.02] filter blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="space-y-4 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              COMPLETED ARCHITECTURAL WORKS
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              Bespoke installations. <br />
              <span className="font-semibold text-zinc-100">Breathtaking functional results.</span>
            </h2>
          </div>

          {/* Slider Controllers */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-full border border-zinc-800 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-all cursor-pointer"
              aria-label="Previous Project"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="font-mono text-zinc-500 text-sm w-12 text-center select-none">
              {activeIndex + 1} / {projects.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3.5 rounded-full border border-zinc-800 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-all cursor-pointer"
              aria-label="Next Project"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Project Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Project Image Panel */}
            <div className="lg:col-span-7 relative h-[320px] md:h-[500px] rounded-[2.50rem] overflow-hidden group shadow-2xl border border-zinc-900 bg-zinc-900">
              <img 
                src={projects[activeIndex].image} 
                alt={projects[activeIndex].title}
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              {/* Image Frame Rim */}
              <div className="absolute inset-0 border border-white/[0.05] pointer-events-none rounded-[2.50rem]" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Project Copy / Metadata Side */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-amber-500 font-mono block">
                  {projects[activeIndex].category}
                </span>
                <h3 className="text-3xl md:text-4xl font-normal tracking-tight text-white leading-tight">
                  {projects[activeIndex].title}
                </h3>
                <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                  <MapPin className="w-3.5 h-3.5 text-zinc-600" />
                  <span>{projects[activeIndex].location}</span>
                </div>
              </div>

              <div className="h-px bg-zinc-900" />

              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                {projects[activeIndex].story}
              </p>

              {/* Achievements list */}
              <div className="space-y-3 pt-2">
                <h4 className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500 stroke-[1.5]" />
                  <span>VERIFIED PERFORMANCE REPORT</span>
                </h4>
                <ul className="space-y-2 text-xs font-light text-zinc-300">
                  {projects[activeIndex].results.map((res, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
