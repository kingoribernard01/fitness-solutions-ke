import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface Sector {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  gridClass: string;
  specs: string[];
}

export default function Sectors() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  const sectorsList: Sector[] = [
    {
      id: "hotels",
      title: "Hotels & Luxury Resorts",
      subtitle: "PRESTIGE WELLNESS GUEST EXPERIENCE",
      description: "Rust-resistant marine-grade equipment coatings, aesthetic spatial design matching local building heritage, and seamless digital onboarding for international travelers.",
      imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200",
      gridClass: "lg:col-span-8 lg:row-span-2 min-h-[450px]",
      specs: ["Acoustic floor absorption", "Biometric card integration", "Technogym cloud syncing"],
    },
    {
      id: "residential",
      title: "Exclusive Residential Devs",
      subtitle: "HIGH-END APARTMENTS & VILLAS",
      description: "Space-optimized equipment racks, virtual personal trainer terminal integrations, and low-frequency vibration isolated sub-floors to maintain resident peace.",
      imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200",
      gridClass: "lg:col-span-4 min-h-[300px]",
      specs: ["Low-vibration floors", "Keyless app entry", "Interactive design language"],
    },
    {
      id: "homes",
      title: "Bespoke Private Estates",
      subtitle: "ULTRA-LUXURY HOME STUDIOS",
      description: "Hand-stitched leather benches, custom solid wood rack frames, hidden cable pulley mechanisms, and modular kinetic tools matching luxury interior palettes.",
      imageUrl: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1200",
      gridClass: "lg:col-span-4 min-h-[300px]",
      specs: ["Leather finish equipment", "Modular kinetic structures", "Architectural integration"],
    },
    {
      id: "commercials",
      title: "Performance Commercial Gyms",
      subtitle: "ELITE STRENGTH & ATHLETICS",
      description: "Heavy-duty lifting platforms, ultra-sturdy plate loaded machines, advanced athlete power telemetry reporting, and functional zones engineered for peak traffic flow.",
      imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200",
      gridClass: "lg:col-span-4 lg:row-span-1 min-h-[350px]",
      specs: ["Plate loaded stations", "Athlete analytics", "Industrial rubber platforming"],
    },
    {
      id: "corporate",
      title: "Corporate Wellness Hubs",
      subtitle: "EMPLOYEE HEATH & ENGAGEMENT",
      description: "Decompression zones, high-density treadmills, interactive leaderboards, and posture correction kinetic cells to support high-performance office ecosystems.",
      imageUrl: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=1200",
      gridClass: "lg:col-span-8 min-h-[350px]",
      specs: ["Decompression pods", "Interactive scoreboard screens", "Ergonomic spaces"],
    }
  ];

  return (
    <section id="projects" className="relative bg-zinc-950 text-white py-32 px-6 md:px-12 border-t border-zinc-900">
      
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block of Sectors */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500">
              02 / Targeted Verticals
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white font-sans max-w-xl">
              Engineering <span className="font-semibold text-white">bespoke environments</span> for elite domains.
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-zinc-500 text-sm leading-relaxed">
              We understand that every sector requires unique spatial logic, material integrity, and technological architecture. We do not apply copy-paste formats.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 auto-rows-auto">
          {sectorsList.map((sector) => {
            const isHovered = hoveredIndex === sector.id;
            return (
              <div
                key={sector.id}
                onMouseEnter={() => setHoveredIndex(sector.id)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative overflow-hidden rounded-[2rem] border border-zinc-900 bg-zinc-900/40 transition-all duration-700 ${sector.gridClass} flex flex-col justify-between`}
              >
                {/* Background image overlay with realistic luxury dark mask */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={sector.imageUrl}
                    alt={sector.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 select-none"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
                  {/* Subtle golden shimmer overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>

                {/* Card Top Information */}
                <div className="relative z-10 p-8 lg:p-10 flex justify-between items-start">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-zinc-400 block group-hover:text-amber-500 transition-colors duration-300">
                      {sector.subtitle}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-full bg-zinc-950/60 border border-white/5 text-zinc-400 group-hover:text-white group-hover:border-white/20 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Bottom / Content Area */}
                <div className="relative z-10 p-8 lg:p-10 space-y-4 mt-auto">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-white transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-zinc-300 text-sm font-light leading-relaxed max-w-lg opacity-0 lg:opacity-100 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    {sector.description}
                  </p>

                  {/* Detailed Spec Badges appearing on hover */}
                  <div className="flex flex-wrap gap-2 pt-2 opacity-80 group-hover:opacity-100 transition-opacity">
                    {sector.specs.map((spec, i) => (
                      <span
                        key={i}
                        className="text-[9px] uppercase tracking-widest font-extrabold border border-zinc-800/80 bg-zinc-950/70 px-2.5 py-1 rounded-md text-zinc-400 group-hover:border-amber-500/20 group-hover:text-amber-400 transition-all duration-300"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
