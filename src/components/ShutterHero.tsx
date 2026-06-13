import React, { useState, useEffect } from "react";
import HeroText from "./ui/hero-shutter-text";
import { ArrowDown, ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroSlide {
  image: string;
  word: string;
  accent: string;
  title: string;
  sub: string;
  assurance: string;
}

const slides: HeroSlide[] = [
  {
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=1600",
    word: "ARCHITECT",
    accent: "DESIGNING ATHLETIC ARCHITECTURE",
    title: "Architecting Breathtaking Fitness Monuments.",
    sub: "We elevate wellness spaces across East Africa. Designing mathematically precise, acoustics-isolated premium commercial complexes, boutique centers, and five-star spa gems.",
    assurance: "Serena & Sarova Approved"
  },
  {
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1600",
    word: "PERFORM",
    accent: "EXCLUSIVE IMPORT SOLUTIONS",
    title: "Uncompromising Biomechanical Stacks.",
    sub: "Direct authorized curation of world-exclusive brands. Heavy-duty Olympic rigs, Halmstad triple-cured weights, and computerized motor benches built for heavy daily cycles.",
    assurance: "British Army Certified"
  },
  {
    image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?auto=format&fit=crop&q=80&w=1600",
    word: "ELEVATE",
    accent: "BESPOKE WELLNESS SANCTUARIES",
    title: "Tailored Executive Private Suites.",
    sub: "Integrating physical beauty with spatial layout safety. Engineered home sanctuaries and corporate workspaces that boost daily adoption and protect joint cartilage.",
    assurance: "Safaricom & Karen Preferred"
  }
];

export default function ShutterHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Rotate every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSectors = (e: React.MouseEvent) => {
    e.preventDefault();
    const sectorsSection = document.getElementById("sectors");
    if (sectorsSection) {
      sectorsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentData = slides[currentSlide];

  return (
    <section className="relative w-screen h-screen min-h-screen bg-zinc-950 flex flex-col justify-between overflow-hidden pt-24 pb-12 px-6 md:px-12">
      
      {/* Cinematic Bleed Carousel Background with Crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.32, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img
              src={currentData.image}
              alt={currentData.title}
              className="w-full h-full object-cover grayscale contrast-125 brightness-75"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Shadow overlays & atmospheric vignette masks */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/60 to-zinc-950 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(9,9,11,0.95) 100%) pointer-events-none" />
      </div>

      {/* TOP HEADER ACCENTS */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start md:items-center border-t border-zinc-900 pt-6 mt-4 gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-extrabold font-mono">
            Direct Authorized Partner // {currentData.assurance}
          </span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-bold font-mono">
          Cesena / Halmstad / Nairobi Suite
        </div>
      </div>

      {/* MAIN LAYOUT SPLIT PLATFORM */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center items-center py-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          
          {/* Left Column: Adaptive Custom Content per Slide */}
          <div className="lg:col-span-6 text-left space-y-6 max-w-xl">
            <span className="text-xs uppercase tracking-[0.35em] text-amber-500 font-extrabold block">
              {currentData.accent}
            </span>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                  {currentData.title}
                </h1>
                <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                  {currentData.sub}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-4 items-center pt-2">
              <button
                onClick={scrollToContact}
                className="px-6 py-3.5 rounded-full bg-amber-500 text-zinc-950 text-xs font-bold tracking-widest uppercase transition-all duration-300 hover:bg-white flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Request Facility Audit</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={scrollToSectors}
                className="px-5 py-3.5 rounded-full border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Explore Verticals</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </button>
            </div>
          </div>

          {/* Right Column: The Core Interactive Typography Stage */}
          <div className="lg:col-span-6 w-full flex flex-col items-center">
            <div className="relative w-full h-[30vh] sm:h-[35vh] lg:h-[40vh] flex items-center justify-center rounded-[2.5rem] border border-zinc-900 bg-zinc-950/40 p-4 shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
              <HeroText text={currentData.word} className="rounded-[2.25rem] overflow-hidden" />
              
              {/* Edge Calibration Metadata Marks */}
              <div className="absolute top-6 left-6 text-[8px] text-zinc-600 font-mono tracking-widest hidden sm:block select-none">
                3D ROTATION SYSTEM - ACTIVE
              </div>
              <div className="absolute top-6 right-6 text-[8px] text-zinc-600 font-mono tracking-widest hidden sm:block select-none">
                INDEX: 0{currentSlide + 1} // TOTAL: 03
              </div>
            </div>
          </div>

        </div>

        {/* Word Switcher Indicators & Slide Controllers */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {slides.map((slide, idx) => {
            const isSelected = currentSlide === idx;
            return (
              <button
                key={idx}
                onClick={() => handleSlideChange(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] uppercase font-mono tracking-widest transition-all cursor-pointer ${
                  isSelected
                    ? "border border-amber-500/30 bg-amber-500/10 text-amber-400 font-bold"
                    : "border border-zinc-900 bg-zinc-950/60 text-zinc-500 hover:text-zinc-300 hover:border-zinc-800"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-amber-500" : "bg-zinc-700"}`} />
                <span>{slide.word}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* BOTTOM CONTROL ACTIONS & METADATA */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-b border-zinc-900 pb-8 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Aspect: Brief Statement */}
        <div className="flex items-center gap-4 max-w-sm text-center md:text-left">
          <div className="w-10 h-10 rounded-full bg-zinc-900/80 border border-zinc-800 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-amber-500 stroke-[1.5]" />
          </div>
          <p className="text-zinc-400 text-xs font-light leading-relaxed">
            Architecting the future of physical health. Trusted by Kenya's five-star resorts, embassies, and bespoke villas.
          </p>
        </div>

        {/* Center Aspect: Slide Progress Indicator (Aesthetic bar) */}
        <div className="flex items-center gap-2 w-32">
          {slides.map((_, i) => (
            <div key={i} className="flex-1 h-1 bg-zinc-900 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-amber-500 transition-all ${
                  currentSlide === i ? "w-full duration-[6000ms] ease-linear" : "w-0 duration-300"
                }`} 
              />
            </div>
          ))}
        </div>

        {/* Right Aspect: Authentic Assurance Details */}
        <div className="hidden lg:flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-zinc-600" />
          <div className="text-left font-mono">
            <p className="text-[9px] text-zinc-400 font-bold leading-none">PREDICTIVE SYSTEMS</p>
            <p className="text-[10px] text-zinc-600 font-medium">Bespoke 3D Layout SLAs</p>
          </div>
        </div>

      </div>
    </section>
  );
}

