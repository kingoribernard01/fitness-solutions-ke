import React from "react";
import { Hammer, Compass, Landmark, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900 py-16 px-6 md:px-12 relative overflow-hidden">
      
      {/* Decorative vertical lines */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-zinc-900/40 pointer-events-none hidden lg:block" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-900/40 pointer-events-none hidden lg:block" />
      <div className="absolute left-3/4 top-0 bottom-0 w-px bg-zinc-900/40 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        
        {/* Main Logo and Tagline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 items-start text-zinc-400">
          
          {/* Logo brand and subtitle */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-black text-zinc-950 text-xs">
                FS
              </div>
              <div className="flex flex-col">
                <span className="text-white text-sm font-bold tracking-[0.25em]">FITNESS SOLUTIONS</span>
                <span className="text-[9px] tracking-wider text-zinc-500 uppercase mt-[-1px]">EAST AFRICA</span>
              </div>
            </div>
            <p className="text-xs text-zinc-500 font-light leading-relaxed max-w-[240px]">
              The premium standard of athletic curation, spatial acoustics, ergonomic installation, and predictive maintenance.
            </p>
          </div>

          {/* Quick links representation */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">Sectors</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#/projects" className="hover:text-amber-400 transition-colors">Hotels & Resorts</a></li>
              <li><a href="#/projects" className="hover:text-amber-400 transition-colors">Corporate wellness</a></li>
              <li><a href="#/projects" className="hover:text-amber-400 transition-colors">Residential Developments</a></li>
              <li><a href="#/projects" className="hover:text-amber-400 transition-colors">Bespoke Home Gyms</a></li>
            </ul>
          </div>

          {/* Brand curation block */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">Curation Tier</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#/products" className="hover:text-amber-400 transition-colors">Technogym Equipment</a></li>
              <li><a href="#/products" className="hover:text-amber-400 transition-colors">Watson Gym assemblies</a></li>
              <li><a href="#/products" className="hover:text-amber-400 transition-colors">Eleiko Barbell standards</a></li>
              <li><a href="#/products" className="hover:text-amber-400 transition-colors">Keiser Pneumatics Specialist</a></li>
            </ul>
          </div>

          {/* Legal references to authorized status */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-mono">Assurance & Legal</h4>
            <p className="text-[11px] text-zinc-500 font-light leading-relaxed">
              Fitness Solutions Kenya is an independent, authorized contractor and curation consultancy operator. Trademarks of Technogym, Watson Gym, Keiser, and Eleiko belong to respective worldwide entities.
            </p>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between text-[11px] text-zinc-500 font-light gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} Fitness Solutions Kenya Ltd. All Rights Reserved.</span>
            <span className="hidden md:inline">/</span>
            <a href="#privacy" className="hover:text-white transition-all">Non-Disclosure Standards (NDA)</a>
            <span className="hidden md:inline">/</span>
            <span className="text-zinc-400">
              Designed by{" "}
              <a 
                href="https://novus-studios.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-amber-500 hover:text-amber-400 font-semibold transition-colors underline decoration-amber-500/30 underline-offset-4"
              >
                Novus Studios
              </a>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" onClick={handleScrollToTop} className="flex items-center gap-1.5 hover:text-white transition-colors group">
              <span className="uppercase tracking-widest font-bold">Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
