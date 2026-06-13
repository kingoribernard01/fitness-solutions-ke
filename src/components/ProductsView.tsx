import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, 
  ShieldCheck, 
  PhoneCall, 
  FileSpreadsheet, 
  Check, 
  ArrowRight, 
  Sparkles, 
  Eye, 
  Maximize2,
  Info,
  Layers,
  Activity,
  Heart,
  TrendingUp,
  Award,
  CircleDot,
  Wrench,
  Gauge,
  HelpCircle,
  MessageSquare
} from "lucide-react";

export default function ProductsView({ onViewHome }: { onViewHome: () => void }) {
  const [activeTab, setActiveTab] = useState<"cardio" | "strength" | "weights" | "functional" | "commercial" | "accessories">("cardio");
  const [selectedUserGroup, setSelectedUserGroup] = useState<string>("hotels");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    org: "",
    equipmentNeeds: "Complete Commercial Setup",
    tel: "",
    customDetails: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.tel) {
      alert("Please provide your name and phone number so our consultants can reach out.");
      return;
    }
    setFormSubmitted(true);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Hello Fitness Solutions Kenya. We would like to consult on premium equipment for our facility: ${formData.equipmentNeeds}.`);
    window.open(`https://wa.me/254700000000?text=${message}`, "_blank");
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen overflow-hidden font-sans antialiased text-left selection:bg-amber-500 selection:text-zinc-950">
      
      {/* ================================================= */}
      {/* SECTION 1: PAGE HERO                              */}
      {/* ================================================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-32 px-6 md:px-12 overflow-hidden border-b border-zinc-900">
        
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1600" 
            alt="Premium Showroom Environment" 
            className="w-full h-full object-cover grayscale contrast-110 brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(9,9,11,0.95) 100%) pointer-events-none" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 w-full text-left space-y-8">
          
          <div className="space-y-8">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              CURATED SHOWROOM // CAPABILITY DECK
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight">
              Elite <span className="font-semibold text-amber-500">Commercial Fitness Equipment</span> from Kenya's Premier <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                Gym Equipment Suppliers.
              </span>
            </h1>
            
            <p className="text-zinc-400 text-sm md:text-lg font-light leading-relaxed max-w-2xl">
              We do not run checkout screens or push generic discount packages. Fitness Solutions Kenya is a trusted advisory portal delivering class-leading commercial-grade athletic platforms carefully configured for long-term value, mechanical perfection, and architectural harmony.
            </p>

            {/* TRUST INDICATORS ROW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-900/80 max-w-3xl">
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Commercial Grade</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Pro Installation</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Technical Support</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Nationwide Delivery</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#showroom-tabs"
                className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 font-sans"
              >
                <span>Browse Curations</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#equipment-consultation"
                className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-950/95 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold uppercase tracking-widest transition-all text-center"
              >
                Request Hardware Consultation
              </a>
            </div>
          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* SECTION 2: INTRODUCTION                           */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                ADVISORY FRAMEWORK
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Equipment is only <br />
                <span className="font-semibold text-zinc-100">part of the solution.</span>
              </h2>
              <div className="h-px bg-zinc-805 bg-zinc-800 w-16" />
              
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Most equipment sellers provide catalogs and drop boxes of generic hardware. We do things differently. We position ourselves as technical consultants to property developers, corporate boards, hotels, and homeowners.
              </p>
              
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Before selecting a treadmill, bike, or strength stack, our system analyzes:
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-zinc-500 py-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>EXPECTED MEMBER TRAFFIC</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>SUBFLOOR DEPTH & LOAD LIMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>BIOMECHANICAL TARGET RANGE</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>MAINTENANCE CYCLE SLAs</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-6">
                <a 
                  href="#expert-buying-guide"
                  className="text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
                >
                  View Buying Matrix
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[380px] rounded-[2rem] overflow-hidden border border-zinc-900 group shadow-2xl bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" 
                alt="Architect and Consultant Spatial review" 
                className="w-full h-full object-cover grayscale contrast-125 scale-102 group-hover:scale-100 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 p-3 bg-zinc-950/90 border border-zinc-900 rounded-xl text-[9px] font-mono text-zinc-400">
                KENYA // KAREN ADVISORY ROOM 01
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 3, 4, 5, 6, 7 & 8: EQUIPMENT CATEGORIES   */}
      {/* ================================================= */}
      <section id="showroom-tabs" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 font-mono block">
              THE HARDWARE CATALOGUE PORTALS
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              Class-leading asset sets. <br />
              <span className="font-semibold text-zinc-200 font-sans">Configured for absolute durability.</span>
            </h2>
            <p className="text-zinc-500 text-xs font-light max-w-lg mx-auto">
              Our equipment catalogs are segmented strategically to match spatial capacity, expected uptime ratios, and user demographics.
            </p>
          </div>

          {/* Symmetrical tab selectors */}
          <div className="flex flex-wrap gap-2 justify-center mb-16">
            {(["cardio", "strength", "weights", "functional", "commercial", "accessories"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 rounded-xl text-[10px] uppercase font-mono tracking-widest transition-all cursor-pointer ${
                  activeTab === tab 
                    ? "border border-amber-500/30 bg-amber-500/10 text-amber-400 font-bold shadow-lg" 
                    : "border border-zinc-900 bg-zinc-950 text-zinc-500 hover:text-zinc-350"
                }`}
              >
                {`[${tab.toUpperCase()}]`}
              </button>
            ))}
          </div>

          {/* Dynamic tabs display block */}
          <AnimatePresence mode="wait">
            {activeTab === "cardio" && (
              <motion.div 
                key="cardio"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 relative h-[380px] md:h-[420px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-xl bg-zinc-900">
                  <img 
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" 
                    alt="Premium commercial cardiorespiratory corridor" 
                    className="w-full h-full object-cover grayscale contrast-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                </div>
                
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-extrabold block">CARDIO EQUIPMENT DECK</span>
                    <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">Cardio Systems</h3>
                    <p className="text-zinc-300 font-medium text-xs font-mono uppercase tracking-wider">Designed For Endurance, Performance, And User Experience</p>
                  </div>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    Cardiovascular assets should elevate user heart health while protecting anatomical joints. Our selection features self-powering treadmills with multi-layered shock decks, high-intensity exercise bikes, low-fatigue ellipticals, smooth fluid rowing simulators, and industrial stair climbers.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-xs space-y-2 text-zinc-300">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">SUPPORT CAPABILITIES:</span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                      <li>• Self-generating generator cells</li>
                      <li>• Integrated telemetry hubs</li>
                      <li>• Custom program memory slots</li>
                      <li>• High speed drive belts</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a 
                      href="#equipment-consultation"
                      className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                    >
                      Explore Cardio Solutions
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "strength" && (
              <motion.div 
                key="strength"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 relative h-[380px] md:h-[420px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-xl bg-zinc-900">
                  <img 
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
                    alt="Heavy structural carbon weight station" 
                    className="w-full h-full object-cover grayscale contrast-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                </div>
                
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-extrabold block">STRENGTH TRAINING DECK</span>
                    <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">Strength Equipment</h3>
                    <p className="text-zinc-300 font-medium text-xs font-mono uppercase tracking-wider">Built To Perform Under Demanding Conditions</p>
                  </div>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    Precision is paramount when managing skeletal resistance. Our strength line provides zero-fatigue Smith machines, modular laser-aligned power racks, solid double-stitched workout benches, dynamic dual cable columns, functional trainers, and large space-saving multi-gym structures.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-xs space-y-2 text-zinc-300">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">BIOMECHANICAL HIGHLIGHTS:</span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                      <li>• Solid 8mm carbon framing</li>
                      <li>• Fully shielded linear sliders</li>
                      <li>• Magnetic locking selectors</li>
                      <li>• Ergonomic grip polymer handles</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a 
                      href="#equipment-consultation"
                      className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                    >
                      Build Strength Zone
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "weights" && (
              <motion.div 
                key="weights"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 relative h-[380px] md:h-[420px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-xl bg-zinc-900">
                  <img 
                    src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800" 
                    alt="Precision knurled urethane dumbbell rows" 
                    className="w-full h-full object-cover grayscale contrast-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                </div>
                
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-505 text-amber-500 font-extrabold block">FREE WEIGHT REPERTOIRE</span>
                    <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">Free Weights</h3>
                    <p className="text-zinc-300 font-medium text-xs font-mono uppercase tracking-wider">Essential Tools For Serious Training</p>
                  </div>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    The physical interface between athlete and gravity must feel perfect. We supply professional-grade solid urethane dumbbells with flawless laser-set labeling, cold-alloy knurled barbell shafts, high-density rubber olympic bumper plates, balanced kettlebells, and heavy vertical storage structures to eliminate floor clutter.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-xs space-y-2 text-zinc-300">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">PHYSICAL STANDARDS:</span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                      <li>• Double weld steel cores</li>
                      <li>• Textured anti-slip surface knurling</li>
                      <li>• Precision balanced calibration (+-10g)</li>
                      <li>• Solid multi-tier geometric racks</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a 
                      href="#equipment-consultation"
                      className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                    >
                      View Weight Arrays
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "functional" && (
              <motion.div 
                key="functional"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 relative h-[380px] md:h-[420px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-xl bg-zinc-900">
                  <img 
                    src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800" 
                    alt="High speed athletic mobility turf with rigging" 
                    className="w-full h-full object-cover grayscale contrast-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                </div>
                
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-extrabold block">FUNCTIONAL TRAINING SYSTEMS</span>
                    <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">Functional Training</h3>
                    <p className="text-zinc-300 font-medium text-xs font-mono uppercase tracking-wider">Movement-Focused Training For Modern Facilities</p>
                  </div>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    Modern high-intensity training requires open, multi-planar freedom. Our functional setups integrate custom structural rigs, durable polyester battle ropes, heavy load pushing sleds, heavy-duty resistance bands, thick birch wood plyometric jump boxes, and performance coordinate turf.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-xs space-y-2 text-zinc-300">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">ATHLETIC SYSTEMS:</span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                      <li>• Dynamic multi-anchor arrays</li>
                      <li>• Self-contained attachment hubs</li>
                      <li>• High density track lanes</li>
                      <li>• Floor coordinate grids</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a 
                      href="#equipment-consultation"
                      className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                    >
                      Inquire Dynamic Setups
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "commercial" && (
              <motion.div 
                key="commercial"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 relative h-[380px] md:h-[420px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-xl bg-zinc-900">
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                    alt="Massive high volume fitness commercial campus" 
                    className="w-full h-full object-cover grayscale contrast-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                </div>
                
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-extrabold block">HIGH-TRAFFIC INFRASTRUCTURE</span>
                    <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">Commercial Equipment</h3>
                    <p className="text-zinc-300 font-medium text-xs font-mono uppercase tracking-wider">Designed For High-Traffic Fitness Facilities</p>
                  </div>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    Commercial gyms, prestigious hotels, corporate wellness campuses, premium schools, and luxurious apartments run operations on a non-stop basis. Outdated consumer platforms will trigger early breakdown cycles. We spec solid industrial heavy-duty installations equipped with wear-resistant coatings and easy service pathways.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-xs space-y-2 text-zinc-300">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">TARGET SEGMENTS Served:</span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                      <li>• Full Scale commercial centers</li>
                      <li>• Luxury resort corridors</li>
                      <li>• Multi-tenant properties</li>
                      <li>• Education training fields</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a 
                      href="#equipment-consultation"
                      className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                    >
                      Request Commercial Catalog
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "accessories" && (
              <motion.div 
                key="accessories"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 relative h-[380px] md:h-[420px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-xl bg-zinc-900">
                  <img 
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" 
                    alt="Neat details of custom rubber flooring and mat stacks" 
                    className="w-full h-full object-cover grayscale contrast-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                </div>
                
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-extrabold block">WORKSPACE ESSENTIAL COVERS</span>
                    <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">Accessories & Flooring</h3>
                    <p className="text-zinc-300 font-medium text-xs font-mono uppercase tracking-wider">The Finishing Touches That Elevate the Fitness Experience</p>
                  </div>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    Great architectural layouts fail if structural noise bleeds downward. We solve complex subfloor acoustics using double-vulcanized antimicrobial rubber rolls, pristine modular vertical racks, solid polyurethane accessory locks, stretching mats, and premium spatial equipment labels.
                  </p>

                  <div className="p-4 bg-zinc-900/60 border border-zinc-850 rounded-2xl text-xs space-y-2 text-zinc-300">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">FACILITY ACCENTS:</span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                      <li>• High density shock floor tiles</li>
                      <li>• Tailored vertical storage designs</li>
                      <li>• Durable non-absorbent foam mats</li>
                      <li>• Stainless weight storage rods</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a 
                      href="#equipment-consultation"
                      className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                    >
                      Discover Facility Finishes
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 9: TRUSTED BRANDS                         */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-20 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="text-center space-y-2 mb-12 max-w-xl mx-auto text-left md:text-center">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 font-mono block">
              WORLD CLASS BRAND ALLIANCES
            </span>
            <div className="h-px bg-zinc-900 w-16 mx-auto my-3" />
            <p className="text-zinc-400 text-xs font-light">
              We maintain direct sourcing contracts with prestigious global pioneers in physiological engineering, guaranteeing original manufacturer calibration.
            </p>
          </div>

          {/* Luxury monochrome grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 justify-items-center opacity-70">
            {["Technogym Alliance", "Precor Direct", "Hammer Strength", "Life Fitness Spec", "Eleiko Certified", "Keiser Compressed Pneumatic", "Concept2 Authorized", "Woodway Elite"].map((logo) => (
              <div 
                key={logo}
                className="px-8 py-4 rounded-xl border border-zinc-900 bg-zinc-950/40 text-zinc-500 font-mono text-[9px] uppercase font-bold tracking-widest hover:text-white hover:border-amber-500/20 hover:bg-amber-500/[0.02] transition-all cursor-pointer"
              >
                {logo}
              </div>
            ))}
          </div>



        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 10: SHOWROOM EXPERIENCE                   */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                PHYSICAL VERIFICATION
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Experience mechanics <br />
                <span className="font-semibold text-zinc-100">before you invest.</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                A digital PDF description cannot match the bodily feeling of pulling dynamic steel plates on a calibrated direct-axis pulley. We warmly invite hotel operators, property developers, and master-level personal training center clients to our Nairobi Karen headquarters for custom test sessions.
              </p>

              <div className="p-5 bg-zinc-900/30 border border-zinc-900 rounded-2xl text-xs space-y-3 font-mono text-zinc-400">
                <span className="text-amber-500 font-extrabold text-[10px] block">SHOWROOM CAPABILITIES:</span>
                <p>• Floor planning mockups using physical layouts</p>
                <p>• Comparative noise checks across multiple rubber flooring ranges</p>
                <p>• Ergonomic frame stature comparisons</p>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <a 
                  href="#equipment-consultation"
                  className="px-6 py-3 rounded-full bg-amber-500 hover:bg-white text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                >
                  Schedule Showroom Appointment
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[380px] md:h-[440px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-2xl bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" 
                alt="Tactile machine selector adjustment in showroom" 
                className="w-full h-full object-cover grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 11: WHO WE SERVE                          */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="max-w-2xl space-y-4 mb-20 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              ENVIRONMENT CALIBRATIONS
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight font-sans">
              Solutions for <br />
              <span className="font-semibold text-zinc-100">every environment.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              {
                title: "Hospitality & Resorts",
                desc: "Quiet cardio drives, elegant color matching, and foolproof interface screens to reduce support burdens from changing international guests.",
                code: "HOSP // SUITE"
              },
              {
                title: "Corporate Workspaces",
                desc: "Ergonomically pre-tested layouts built to reverse desktop workspace posture fatigue and spark employee physical adoption rates.",
                code: "CORP // VITAL"
              },
              {
                title: "Commercial Complexes",
                desc: "Extreme high-uptime cable guides, multi-axis heavy carbon frames, and high density polyurethane drops built for 18-hour continuous operations.",
                code: "COMM // APEX"
              },
              {
                title: "Residential Penthouse Gyms",
                desc: "Compact multi-functional frames engineered to boost spatial property units value while isolating floor shock drop vibrations.",
                code: "RESI // LUXE"
              },
              {
                title: "Educational Athletic Fields",
                desc: "Fully enclosed load piles, antimicrobial surfaces, and balanced biological arcs built to protect teenage joint development safely.",
                code: "ACAD // SHIELD"
              },
              {
                title: "Private Sanctuaries",
                desc: "Bespoke silent setups built with low ambient noise levels and sleek textures to complement individual home interiors.",
                code: "HOM // PRIV"
              }
            ].map((card, i) => (
              <div 
                key={i}
                className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 flex flex-col justify-between h-[280px] group hover:border-zinc-800 transition-all"
              >
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-4">{card.code}</span>
                  <h3 className="text-lg font-extrabold text-zinc-200 group-hover:text-amber-500 transition-colors uppercase tracking-tight">{card.title}</h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed mt-2">{card.desc}</p>
                </div>

                <a 
                  href="#equipment-consultation"
                  className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-550 text-amber-500 font-mono mt-4"
                >
                  <span>Select Segment Layout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>



        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 12: BUYING GUIDE                          */}
      {/* ================================================= */}
      <section id="expert-buying-guide" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                ACQUISITION ARCHITECTURE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight font-sans">
                Not sure what <br />
                <span className="font-semibold text-zinc-100">equipment you need?</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              
              <p className="text-zinc-400 text-sm font-light leading-relaxed font-sans">
                Equipping a commercial wellness facility requires careful asset management. Avoid buying excess cardio frames that end up collecting dust, or selecting structures with uncalibrated movement angles that cause customer fatigue.
              </p>

              <p className="text-zinc-500 text-xs font-light leading-relaxed font-sans">
                Our advisors will help you balance proper cardio-resistance ratios (CR), physical walk lanes clearances, subfloor impact vibration damping, and dynamic floor mapping.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-6">
                <a 
                  href="#equipment-consultation"
                  className="px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors font-sans"
                >
                  Download Expert Buying Guide PDF
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-900 rounded-[2.5rem] p-8 space-y-6">
              <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest block border-b border-zinc-900 pb-3">4-TIER HARDWARE ACQUISITION PHASES</span>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start pb-4 border-b border-zinc-900">
                  <span className="text-amber-500 font-mono text-sm">01 /</span>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-zinc-200 uppercase">CALIBRATE DEVICE CAPACITY</h4>
                    <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Map actual demographic peak hours to calculate optimal cardio versus weights layouts.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start pb-4 border-b border-zinc-900">
                  <span className="text-amber-500 font-mono text-sm">02 /</span>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-zinc-200 uppercase">SUBFLOOR ACOUSTICS DAMPING</h4>
                    <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Identify weight drop zones to preserve subfloor structures and isolate sound travel.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start pb-4 border-b border-zinc-900">
                  <span className="text-amber-500 font-mono text-sm">03 /</span>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-zinc-200 uppercase">BIOMECHANICAL ARCS SELECT</h4>
                    <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Select cable structures and weights aligned with natural human posture limits.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <span className="text-amber-500 font-mono text-sm">04 /</span>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-zinc-200 uppercase">SERVICE PLAN ACTIVATION</h4>
                    <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Activate custom preventative care agreements to secure long-term physical asset values.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 13: WHY OUR EQUIPMENT                     */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="max-w-2xl space-y-4 mb-20 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
              VALUE STEWARDSHIP
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight font-sans">
              Why absolute <br />
              <span className="font-semibold text-zinc-100">quality matters.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Durable Materials",
                desc: "8mm solid carbon framing, flawless double-powder coatings, and wear-resistant polymer shields to protect cables from ongoing friction.",
                icon: ShieldCheck
              },
              {
                title: "Biomechanical Arcs",
                desc: "Movement axes aligned precisely with natural human ranges to reduce joint fatigue and protect physical posture limits.",
                icon: Activity
              },
              {
                title: "User Experience",
                desc: "Quiet self-generating power drives, smooth-gliding guide cables, and soft tactile leather padding.",
                icon: Heart
              },
              {
                title: "Professional Safety",
                desc: "Fully shielded stack weights, dynamic magnetic security pins, and fail-safe safety clamps to eliminate guest injuries.",
                icon: Award
              },
              {
                title: "Karen Parts Warehouse",
                desc: "We stock extensive factory backup spare parts in our Nairobi warehouse, securing rapid repair cycles.",
                icon: Wrench
              },
              {
                title: "High Residual Value",
                desc: "Tier-one certified fitness assets hold up to 60% of their values over multiple years of use, outperforming generic imports.",
                icon: TrendingUp
              }
            ].map((pt, idx) => {
              const Icon = pt.icon;
              return (
                <div 
                  key={idx}
                  className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-4 hover:border-zinc-800 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-zinc-200 uppercase tracking-tight">{pt.title}</h3>
                    <p className="text-zinc-400 text-xs font-light leading-relaxed mt-2">{pt.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>



        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 14: CLIENT TESTIMONIALS                    */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                PEER DOCUMENTED EVIDENCE
              </span>
              <div className="h-px bg-zinc-800 w-16" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight font-sans">
                True records of <br />
                <span className="font-semibold text-zinc-100">unmatched performance.</span>
              </h2>
            </div>
            
            <div className="lg:col-span-7 lg:pt-8">
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                We back our advice with physical facility performance parameters. Read reviews from completed hotel gym expansions, commercial sports centers, and upscale residential apartment assets.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
            {[
              {
                quote: "The personalized cardiorespiratory equipment from Fitness Solutions has operated for over 36 months of intense hotel guest use without a single failure or slipped belt. Outstanding spatial planning.",
                author: "Raymond Kipchumba",
                role: "Operations Director",
                org: "Serena Resorts Group East Africa"
              },
              {
                quote: "Their biomechanics stacks completely solved our corporate coaching compliance targets. Prior setups caused user complaints, but this line fits employees perfectly.",
                author: "Clarice Mwangi",
                role: "VP Wellness Coordinator",
                org: "Safaricom Group Westlands Campus"
              },
              {
                quote: "Purchasing tier-one assets through their advisory saved our company up to 85% in cumulative third-year repairs compared to cheap generic alternatives.",
                author: "Marcus Bett",
                role: "Infrastructure Director",
                org: "Aga Khan Sports Complex"
              }
            ].map((test, index) => (
              <div 
                key={index}
                className="p-8 rounded-[2rem] border border-zinc-900 bg-zinc-950/40 flex flex-col justify-between h-[300px] relative"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-500 text-xs">
                    {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                  </div>
                  <p className="text-zinc-300 text-xs md:text-sm font-light leading-relaxed italic">
                    "{test.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-900">
                  <span className="text-xs font-extrabold text-zinc-100 block uppercase">{test.author}</span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">{test.role} // {test.org}</span>
                </div>
              </div>
            ))}
          </div>



        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 15: FINAL CTA                             */}
      {/* ================================================= */}
      <section id="equipment-consultation" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
        
        {/* Background graphic elements */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200" 
            alt="Majestic high end wellness environment"
            className="w-full h-full object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              INITIATE SYSTEM CALIBRATION
            </span>
            <h2 className="text-3xl md:text-6xl font-black tracking-tight text-white leading-none">
              Let's find the right <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                equipment for your facility.
              </span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
              Choose absolute confidence over guesswork. submit your layout parameters to have our senior consultants evaluate your goals.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            
            {/* Quick Route coordinates */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-zinc-100">Advisory Connect</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Converse directly with a Kenya-based certified layout engineer. No sales script loops or boring retail copy. Honest structural planning.
                </p>
              </div>

              {/* THREE CONVERTIBLE CALL ACTIONS */}
              <div className="space-y-3 font-sans">
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full p-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer font-mono"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Consult directly on WhatsApp</span>
                </button>

                <button 
                  onClick={() => {
                    const el = document.getElementById("quote-card-form");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full p-4 rounded-2xl bg-white hover:bg-amber-500 hover:text-zinc-950 active:scale-98 text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Request custom hardware proposal</span>
                </button>

                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-xs space-y-2 font-mono text-zinc-400">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block pb-1 border-b border-zinc-850">DIRECT COORDINATES //</span>
                  <p>TEL: <a href="tel:+254712345678" className="hover:text-amber-500 font-bold text-zinc-200">0712 345 678</a></p>
                  <p>EMAIL: <a href="mailto:showroom@fitnesssolutions.co.ke" className="hover:text-amber-500 font-bold text-zinc-200">showroom@fitnesssolutions.co.ke</a></p>
                  <p>HQ ADDRESS: Karen Bypass Interchange, Nairobi</p>
                </div>
              </div>
            </div>

            {/* Structured Card Request forms */}
            <div id="quote-card-form" className="lg:col-span-7 bg-zinc-900/60 backdrop-blur-md border border-zinc-850 p-8 rounded-[2rem] shadow-2xl relative w-full">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <span className="text-[9px] font-mono text-amber-500 font-extrabold uppercase">FS-PRO SECURE SHOWROOM PORTAL</span>
                      <h3 className="text-xl font-bold text-white uppercase tracking-tight">Request Equipment Calibration</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">Full Name *</label>
                        <input 
                          type="text" 
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-805 border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-650 placeholder-zinc-600 focus:outline-none focus:border-amber-550 focus:border-amber-500 transition-colors"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">Phone Number *</label>
                        <input 
                          type="tel" 
                          name="tel"
                          required
                          value={formData.tel}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-805 border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-650 placeholder-zinc-600 focus:outline-none focus:border-amber-550 focus:border-amber-500 transition-colors"
                          placeholder="+254 7..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">ORGANIZATION BRAND</label>
                        <input 
                          type="text" 
                          name="org"
                          value={formData.org}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-805 border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-650 placeholder-zinc-650 focus:outline-none focus:border-amber-550 focus:border-amber-500 transition-colors"
                          placeholder="Organization name"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">curated equipment request</label>
                        <select 
                          name="equipmentNeeds"
                          value={formData.equipmentNeeds}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
                        >
                          <option value="Complete Commercial Setup">Complete Commercial Suite</option>
                          <option value="Curated Hotel Spa Range">Curated Hotel Spa Range</option>
                          <option value="Corporate Space Platform">Corporate Space Platform</option>
                          <option value="Private Home Sanctuary Layout">Private Home Sanctuary Layout</option>
                          <option value="Acoustic Shock Rubber Flooring Accessories">Acoustic Shock Rubber Flooring & Accessories</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">Layout constraints & expected metrics</label>
                      <textarea 
                        name="customDetails"
                        value={formData.customDetails}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full p-3 bg-zinc-950 border border-zinc-805 border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-650 placeholder-zinc-600 focus:outline-none focus:border-amber-550 focus:border-amber-500 transition-colors resize-none"
                        placeholder="Please elaborate on your approximate floor area, expected peak volumes, or any physical sound insulation parameters..."
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-amber-500 text-zinc-950 hover:bg-white text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 font-sans cursor-pointer active:translate-y-0.5"
                    >
                      <span>Transmit Calibration Specifications</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-emerald-505 text-emerald-500 font-extrabold uppercase">CALIBRATION TRANSMISSION REGISTERED</span>
                      <h4 className="text-2xl font-bold text-white uppercase tracking-tight">Specifications Transmitted</h4>
                      <p className="text-zinc-400 text-xs font-light leading-relaxed max-w-md mx-auto">
                        Your physical environment coordinates have been securely mapped to our project queue. A certified hardware calibration director will contact you within 2 business hours.
                      </p>
                    </div>

                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-mono lowercase tracking-widest mt-4"
                    >
                      [transmit another coordinate set]
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
