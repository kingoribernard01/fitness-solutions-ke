import React from "react";
import { motion } from "framer-motion";
import { Shield, Building2, Landmark, HelpCircle, ArrowUpRight } from "lucide-react";

export default function TrustWall() {
  const clients = [
    { name: "Safaricom PLC", type: "Corporate Headquarters", location: "Nairobi", icon: Building2 },
    { name: "Serena Hotels", type: "Luxury Travel & Resorts", location: "East Africa", icon: Building2 },
    { name: "Sarova Hotels & Resorts", type: "Premium Hospitality", location: "Kenya", icon: Building2 },
    { name: "The National Assembly", type: "State Security & Officers", location: "Government", icon: Landmark },
    { name: "British Army Training Unit (BATUK)", type: "Tactical & Commercial Elite", location: "Embakasi/Nanyuki", icon: Shield },
    { name: "Karen Country Club", type: "Premium Private Club", location: "Karen", icon: Landmark },
    { name: "Windsor Golf & Country Club", type: "Elite Sport Sanctuary", location: "Nairobi", icon: Landmark },
    { name: "Canadian Embassy", type: "Diplomatic Mission Facility", location: "Nairobi", icon: Landmark },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="trustable" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      {/* Structural Accent Lines */}
      <div className="absolute top-0 left-1/4 h-full w-px bg-zinc-900/40 pointer-events-none" />
      <div className="absolute top-0 left-3/4 h-full w-px bg-zinc-900/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 md:mb-24">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              TRUST PLATFORM
            </span>
            <div className="h-px w-20 bg-amber-500" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              The choice of <br />
              <span className="font-extrabold text-zinc-100">sovereign standards.</span>
            </h2>
          </div>
          
          <div className="lg:col-span-7 lg:pt-8 space-y-6">
            <p className="text-zinc-400 text-base md:text-lg font-light leading-relaxed">
              Leading organizations don’t purchase equipment; they invest in operational longevity and architectural integration. We are the premier technical partner trusted by diplomatic missions, tactical academies, and luxury hotel chains across East Africa.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#/contact"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-500 hover:text-white uppercase transition-colors group"
              >
                <span>Request Project Case Studies</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Client Wall Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-900 border border-zinc-900 rounded-3xl overflow-hidden"
        >
          {clients.map((client, index) => {
            const Icon = client.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-zinc-950 hover:bg-zinc-900/40 p-8 flex flex-col justify-between min-h-[180px] transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div className="p-2.5 rounded-lg bg-zinc-900 group-hover:bg-amber-500/10 text-zinc-500 group-hover:text-amber-500 transition-colors">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <span className="text-[9px] font-mono text-zinc-700 group-hover:text-amber-500/40 transition-colors">
                    / 0{index + 1}
                  </span>
                </div>

                <div className="space-y-1 pt-6 text-left">
                  <h3 className="text-base font-bold text-zinc-200 group-hover:text-white group-hover:translate-x-1 transition-all">
                    {client.name}
                  </h3>
                  <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-zinc-500">
                    <span>{client.type}</span>
                    <span className="text-zinc-600 font-light">{client.location}</span>
                  </div>
                </div>

                {/* Subtle border bottom hover highlight */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Context metadata block as a design detail */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] font-mono tracking-widest text-zinc-600 uppercase gap-4">
          <div>PHOTOGRAPHY DIRECTION: Minimalist architectural exposure • Monochrome values • Real-site environments</div>
          <div>EMOTIONAL GOAL: Absolute authority • Institutional-grade stability • Understated confidence</div>
        </div>

      </div>
    </section>
  );
}
