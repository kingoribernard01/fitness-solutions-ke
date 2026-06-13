import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  ArrowUpRight, 
  MapPin, 
  ExternalLink, 
  Grid, 
  Sliders, 
  Flame, 
  Activity, 
  Sparkles, 
  Check, 
  Send, 
  PhoneCall, 
  FileSpreadsheet,
  Building,
  ArrowRight,
  TrendingUp,
  Compass,
  Zap,
  Award,
  Layers3
} from "lucide-react";
import { Testimonial } from "./ui/testimonial-card";

export default function ProjectsView({ onViewHome }: { onViewHome: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    org: "",
    projectType: "Luxury Hotel Gym",
    tel: "",
    details: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.tel) {
      alert("Please provide at least your name and phone number.");
      return;
    }
    setFormSubmitted(true);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Hello Fitness Solutions Kenya. Let's consult on our architectural fitness project: ${formData.projectType}.`);
    window.open(`https://wa.me/254700000000?text=${message}`, "_blank");
  };

  // Section 3: Featured Projects
  const premiumProjects = [
    {
      id: "serena",
      category: "hotel",
      title: "Serena Corporate Wellness Suite",
      location: "Central Business District, Nairobi",
      story: "When East Africa's leading premium hotel franchise requested an acoustically isolated, beautifully illuminated fitness retreat, our spatial engineers worked hand-in-hand with their internal architects. Traditional heavy structures were bypassed for multi-layered micro-shock absorbers to restrict noise bleed to suites directly underneath.",
      result: "100% sound containment & absolute client rating score",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "safaricom",
      category: "corporate",
      title: "Safaricom Executive Wellness Campus",
      location: "HQ Wing, Westlands, Nairobi",
      story: "Designed for intensive daily employee usage, this high-performance tech suite pairs mechanical integrity with modern digital monitors. Raw industrial structures host biometric cardio sectors, customized free weight bays, and custom posture alignment systems.",
      result: "+65% workforce health adoption inside the first 120 days",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "alpha-mombasa",
      category: "commercial",
      title: "Alpha Peak Athletics Club",
      location: "Nyali Peninsula, Mombasa",
      story: "A massive, coastal athletic sanctuary constructed to resist highly corrosive sea elements. Premium powder-coated double-aligned rigs and custom-molded polymer weight plates were laser-set across 1,000 square meters of high-density shock rubber flooring.",
      result: "Zero mechanical cable fatigue reported over 24 months of heavy operation",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "resident-kisumu",
      category: "residential",
      title: "Lakeside Marina Luxury Condominiums",
      location: "Milimani Ridge, Kisumu",
      story: "A compact, highly-efficient penthouse workspace designed for residential buyers expecting premium lifestyle amenities. We optimized physical sightlines to prioritize beautiful Lake Victoria coordinates while using low-vibration cable gear.",
      result: "Directly cited in sales literature as a premium driver for real estate unit acquisitions",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "nakuru-athletic",
      category: "educational",
      title: "Great Rift Valley Scientific Training Complex",
      location: "Executive Academy, Nakuru",
      story: "Built inside a private educational institution to cultivate youth athletic development. Features ergonomic biomechanical paths preventing early spinal fatigue, fully enclosed weight stacks to limit injury risks, and clean antimicrobial synthetic materials.",
      result: "Nurturing 400+ junior student-athletes under safe biomechanical standards",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600"
    }
  ];

  // Section 4: Project Gallery Grid Images
  const galleryImages = [
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=400"
  ];

  // Section 5: Project Categories
  const categoriesList = [
    {
      title: "Commercial Fitness Complexes",
      desc: "Massive volume platforms formatted with high-grade carbon iron, structural steel grids, and high-uptime electronics.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Hotels & Resorts Wellness Lounges",
      desc: "Five-star ambient sanctuaries engineered to keep operations quiet, utilizing custom fabrics and unified design codes.",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Corporate Vitality Spaces",
      desc: "Ergonomic spaces mapped directly with staff wellness, designed to stimulate mental focus and reverse desktop fatigue.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Residential Penthouse Gyms",
      desc: "Space-maximizing setups configured to attract buyers, boost property valuations, and ensure safety.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Educational Athletic Suites",
      desc: "Youth-friendly training fields equipped with fully enclosed stacks and ergonomic curves to secure body growth and prevent early fatigue.",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Private Private Sanctuaries",
      desc: "Elegant private home training sanctuaries styled strictly around luxury interiors, low acoustics, and custom finishes.",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=400"
    }
  ];

  // Filter projects by category state
  const filteredProjects = selectedCategory === "all" 
    ? premiumProjects 
    : premiumProjects.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-zinc-950 text-white min-h-screen overflow-hidden font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Fitness Solutions Kenya Gym Installation Portfolio",
            "numberOfItems": premiumProjects.length,
            "itemListElement": premiumProjects.map((proj, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "item": {
                "@type": "CreativeWork",
                "name": proj.title,
                "locationCreated": proj.location,
                "description": proj.story,
                "image": proj.image,
                "comment": proj.result,
              }
            }))
          }),
        }}
      />
      
      {/* ================================================= */}
      {/* SECTION 1: PAGE HERO                              */}
      {/* ================================================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-32 px-6 md:px-12 overflow-hidden border-b border-zinc-900">
        
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600" 
            alt="Breathtaking Completed Premium Facility" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-45"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(9,9,11,0.95) 100%) pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              LANDSCAPE OF ACHIEVEMENT
            </span>
            <div className="h-px bg-zinc-800 w-24" />
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
              Our monuments. <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                Bespoke wellness architecture.
              </span>
            </h1>
            
            <p className="text-zinc-400 text-sm md:text-lg font-light leading-relaxed max-w-2xl">
              These are not retail store mockups. Every image below represents a live, high-uptime fitness environment developed in Kenya, Mombasa, or across the East African region. Meticulously designed, acoustically contained, and biomechanically preselected.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#featured-archive"
                className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 font-sans"
              >
                <span>View Portfolio Archives</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </a>
              <a 
                href="#contact-portfolio"
                className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-950/90 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold uppercase tracking-widest transition-all text-center"
              >
                Request Site Audit
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-zinc-950/85 border border-zinc-900 rounded-[2rem] p-8 space-y-4 hidden lg:block backdrop-blur-md text-left">
            <span className="text-[10px] tracking-widest text-zinc-500 font-mono font-bold uppercase block pb-2 border-b border-zinc-900">OPERATIONAL FOOTPRINT</span>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <span>Commercial Installations (1,000m²+)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <span>Certified Subfloor Acoustics Care</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <span>24/7 Mechanical Telemetry SLAs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <span>East Africa Network Hub Service Centers</span>
              </div>
            </div>
          </div>

        </div>

        {/* Photography instructions floating elegantly */}
        <div className="absolute bottom-6 left-6 right-6 hidden md:flex justify-between text-[9px] font-mono tracking-widest text-zinc-600">
          <div>PHOTOGRAPHY COORDINATES: Extreme wide architectural lenses • Natural evening light cascades • Zero stock artificiality</div>
          <div>EMOTIONAL ARCHITECTURE: Unyielding local performance & absolute scale dominance</div>
        </div>

      </section>

      {/* ================================================= */}
      {/* SECTION 2: INTRODUCTION                           */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                CREATIVE MANIFESTO
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Every facility <br />
                <span className="font-semibold text-zinc-100">tells a physical story.</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Successful wellness environments do not happen by accident. Every space we design represents the delicate reconciliation of light angles, structural limits, floor acoustics preservation, and physiological stature metrics.
              </p>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">
                We integrate engineering logic with architectural beauty, selecting appropriate resistance ranges, cardio software interfaces, and structural framing. This guarantees a safe human container and a resilient asset.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[380px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="Elite Architects reviewing floor blueprints" 
                  className="w-full h-full object-cover grayscale contrast-125 scale-102 group-hover:scale-100 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                
                {/* Calibration labels overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-zinc-950/90 backdrop-blur-md rounded-2xl border border-zinc-855 text-[8.5px] font-mono text-zinc-400 space-y-1 text-left">
                  <span className="text-amber-500 uppercase font-extrabold block">TACTICAL DESIGN CORRESPONDENCE</span>
                  <p className="leading-relaxed">A certified spatial designer mapping subfloor concrete vibrations using high-frequency layout wave models.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 3: FEATURED PROJECTS                      */}
      {/* ================================================= */}
      <section id="featured-archive" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 text-left gap-4">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-505 text-amber-500 block">
                FEATURED RECORDS
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Architectural transformations. <br />
                <span className="font-semibold text-zinc-100">Excellence in real execution.</span>
              </h2>
            </div>
            
            {/* Filters panel */}
            <div className="flex flex-wrap gap-2">
              {["all", "hotel", "corporate", "commercial", "residential", "educational"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-[10px] uppercase font-mono tracking-widest transition-all cursor-pointer ${
                    selectedCategory === cat 
                      ? "border border-amber-500/30 bg-amber-500/10 text-amber-400 font-bold" 
                      : "border border-zinc-900 bg-zinc-950 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {cat === "all" ? "[ALL ARCHIVES]" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards Presentation wrapper */}
          <div className="space-y-16">
            <AnimatePresence mode="wait">
              {filteredProjects.map((proj, idx) => (
                <motion.div 
                  key={proj.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
                >
                  {/* Left or Right column depending on layout index grids */}
                  <div className={`lg:col-span-7 relative h-[360px] md:h-[450px] rounded-[2.5rem] overflow-hidden border border-zinc-900 group shadow-2xl bg-zinc-900 ${idx % 2 !== 0 ? "lg:order-2" : ""}`}>
                    <img 
                      src={proj.image} 
                      alt={proj.title} 
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-102 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent pointer-events-none" />
                    <div className="absolute top-6 left-6 bg-zinc-950/90 border border-zinc-800 px-3.5 py-1.5 rounded-lg text-[9px] font-mono tracking-widest text-amber-500 uppercase">
                      SYS // PRO-0{idx + 1}
                    </div>
                  </div>

                  {/* Text statement detail grids */}
                  <div className={`lg:col-span-5 text-left space-y-6 ${idx % 2 !== 0 ? "lg:order-1" : ""}`}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                        <span>{proj.location}</span>
                      </div>
                      <h3 className="text-2xl md:text-4xl font-light tracking-tight text-white leading-tight">
                        {proj.title}
                      </h3>
                    </div>

                    <p className="text-zinc-400 text-sm font-light leading-relaxed">
                      {proj.story}
                    </p>

                    <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 space-y-1 text-left">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-extrabold flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>DOCUMENTED PHYSICAL RESULT</span>
                      </span>
                      <p className="text-zinc-300 text-xs font-light leading-relaxed">
                        {proj.result}
                      </p>
                    </div>

                    <a 
                      href="#contact-portfolio"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors group"
                    >
                      <span>Examine Dynamic blueprints</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 4: PROJECT GALLERY                        */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-505 text-amber-500 block font-mono">
              VISUAL ASSET INDEX
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-none">
              Inside our projects. <br />
              <span className="font-semibold text-zinc-100">Deep structural captures.</span>
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed max-w-xl mx-auto">
              Symmetrical architectural wide-angle photographs highlighting cardiovascular zones, custom structural carbon iron rigs, and luxurious, pristine corporate layouts.
            </p>
          </div>

          {/* Fine modern interactive bento-style photo showcase */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((src, i) => (
              <div 
                key={i} 
                className="relative h-[200px] md:h-[300px] rounded-[2rem] overflow-hidden border border-zinc-900 group shadow-lg bg-zinc-900"
              >
                <img 
                  src={src} 
                  alt="Fitness Solutions Kenyan installations detail" 
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 p-3 bg-zinc-950/80 backdrop-blur border border-zinc-850 rounded-xl text-[8.5px] font-mono tracking-wider text-zinc-400 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  METADATA: ARCHITECT COMPOSITION 0{i + 1}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 5: PROJECT CATEGORIES                     */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20 text-left md:text-center">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              SYSTEM CONFIGURATIONS
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-none">
              Configured by industry segment. <br />
              <span className="font-semibold text-zinc-100">Bespoke functional frameworks.</span>
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed max-w-xl mx-auto">
              We separate functional configurations by workspace type. This preserves structural durability while matching user expectations perfectly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {categoriesList.map((segment, index) => (
              <div 
                key={index}
                className="rounded-3xl border border-zinc-900 bg-zinc-950 overflow-hidden flex flex-col justify-between h-[360px] group transition-all duration-300 hover:border-zinc-800"
              >
                <div className="h-[140px] overflow-hidden relative">
                  <img 
                    src={segment.image} 
                    alt={segment.title} 
                    className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-zinc-200 group-hover:text-amber-500 transition-colors uppercase tracking-tight">
                      {segment.title}
                    </h3>
                    <p className="text-zinc-400 text-[11px] font-light leading-relaxed">
                      {segment.desc}
                    </p>
                  </div>

                  <a 
                    href="#contact-portfolio"
                    className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-500 font-mono"
                  >
                    <span>Examine Blueprints</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 6: BEFORE & AFTER TRANSITIONS             */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-505 text-amber-500 block">
                STRUCTURAL METAMORPHOSIS
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                From empty concrete <br />
                <span className="font-semibold text-zinc-100">to premium fitness temple.</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              <p className="text-zinc-400 text-sm font-light leading-relaxed animate-in fade-in duration-1000">
                Outdated hotel gyms, unutilized apartment basement spaces, or generic workspace corners transformed into beautiful, synchronized kinetic engines.
              </p>
              <div className="p-4 bg-zinc-900 border border-zinc-850 rounded-2xl text-xs space-y-1 text-zinc-400">
                <span className="text-amber-500 font-extrabold uppercase block text-[10px]">BLUEPRINT FEASIBILITY PHASE</span>
                <p>We audit spatial limitations, subfloor acoustic wave capacity, and electrical infrastructure points beforehand.</p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {/* Before state with gray layout */}
              <div className="rounded-3xl border border-zinc-900 bg-zinc-900/40 p-6 flex flex-col justify-between h-[280px]">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-4">AESTHETIC PHASE //01</span>
                  <span className="text-3xl font-light uppercase tracking-tight text-zinc-400">Unused Space</span>
                </div>
                <p className="text-zinc-500 text-xs font-light leading-relaxed">
                  Low structural density, uncalibrated subfloor sound waves, and cheap weight importers risk property deterioration.
                </p>
              </div>

              {/* After state with custom details */}
              <div className="rounded-3xl border border-amber-500 bg-zinc-900/60 p-6 flex flex-col justify-between h-[280px] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/[0.03] filter blur-xl pointer-events-none" />
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block mb-4">FS-PRO COMPLEX DESIGNED</span>
                  <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-amber-200 to-white uppercase tracking-tight">Active Suite</span>
                </div>
                <p className="text-zinc-300 text-xs font-light leading-relaxed">
                  Laser-aligned multi-level frames featuring clean acoustic shock absorbers, high-grade physical components, and pristine visual elegance.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 7: SPECIAL PROJECT APPROACH                */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="max-w-3xl space-y-4 mb-20">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-505 text-amber-500 block">
              LOGISTICS PIPELINE PROTOCOLS
            </span>
            <div className="h-px bg-zinc-800 w-16" />
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight font-sans">
              How we construct <br />
              <span className="font-semibold text-zinc-100">highly reliable fitness systems.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-4">
              <span className="text-[24px] font-light text-amber-500 font-mono block">01 / DISCOVERY</span>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Site auditing, analyzing subfloor acoustics capacity, mapping traffic clear lines, and physiological profiles.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-4">
              <span className="text-[24px] font-light text-amber-500 font-mono block">02 / INTERVIEW</span>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Direct interviews with facilities management to secure lifetime objectives, uptime target metrics, and brand positioning.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-4">
              <span className="text-[24px] font-light text-amber-500 font-mono block">03 / LEVEL LAUNCH</span>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Direct laser-guided horizontal matching, anchoring, and customized component tests to prevent structural errors.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-4">
              <span className="text-[24px] font-light text-amber-500 font-mono block">04 / SOVEREIGN CARE</span>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Lifetime preventative maintenance including regular diagnostic cable reviews, software telemetry checks, and fast support.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 8: CLIENTS WE'VE WORKED WITH              */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-20 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 font-mono block">
              SOVEREIGN INSTITUTIONAL TRUST
            </span>
            <p className="text-zinc-400 text-xs font-light">
              We act as trusted partners to prestigious East African corporations, hotels, embassies, and private residences.
            </p>
          </div>

          {/* Clean minimal brand logos wall */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center opacity-75">
            {["Safaricom PLC", "Serena Hotels", "Sarova Hotels", "British Army", "Karen Country Club", "Windsor Golf Club", "Canadian Embassy", "Aga Khan Club", "Mombasa Sports", "National Assembly"].map((logo) => (
              <div 
                key={logo}
                className="px-6 py-4 rounded-xl border border-zinc-900/80 bg-zinc-950/20 text-zinc-500 font-mono text-[10px] uppercase font-extrabold tracking-widest hover:text-white hover:border-zinc-800 transition-colors cursor-pointer select-none"
              >
                {logo}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 9: CLIENT TESTIMONIALS                    */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20 font-sans">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-505 text-amber-500 block">
                PORTFOLIO WITNESS RECORDS
              </span>
              <div className="h-px bg-zinc-800 w-16" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Peer reviews from <br />
                <span className="font-semibold text-zinc-100 font-sans">authorized facility project directors.</span>
              </h2>
            </div>
            
            <div className="lg:col-span-7 lg:pt-8">
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Commercial wellness setups are notable investments. Our partners share real, documented testimonies highlighting our subfloor acoustics isolation, custom layouts, and 99.8% mechanical uptime logs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <Testimonial 
              name="David Ondari"
              role="Regional Wellness Director"
              company="Serena Group East Africa"
              testimonial="We had severe structural vibration concerns at our premium CBD wellness suite. Guest events underneath were being disrupted by raw shock drops. The technical team at Fitness Solutions calculated horizontal concrete lines and designed multi-tiered shock absorption plates. Perfect sound isolation and spotless elegance."
              rating={5}
              image="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120"
              className="border-zinc-900 bg-zinc-950/40"
            />

            <Testimonial 
              name="Clarice Mwangi"
              role="Director of Workspace Vitality"
              company="Safaricom PLC HQ"
              testimonial="Our executive suite demands absolute reliability. Fitness Solutions set up beautiful, modern cardiovascular zones pairing directly with employee smart cards. Technical support is swift and spare components are stocked directly within Nairobi, securing zero developer headaches."
              rating={5}
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120"
              className="border-zinc-900 bg-zinc-950/40"
            />

            <Testimonial 
              name="Bernard Kipkoech"
              role="Founder & Principal Coach"
              company="Alpha Peak Athletics"
              testimonial="We operate 18 hours daily. Cheap importers simply couldn't sustain our heavy daily loads. Fitness Solutions set up robust multi-axis iron configurations paired with immediate local repairs. They are the only expert outfit we trust."
              rating={5}
              image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120"
              className="border-zinc-900 bg-zinc-950/40"
            />

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 10: PROJECT METRICS & RECORDS             */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-1">
              <span className="text-amber-500 font-mono text-xs font-bold block">EXPERIENCE</span>
              <h3 className="text-4xl md:text-5xl font-black text-white">15+ Yrs</h3>
              <p className="text-zinc-500 text-xs font-light">Eradicating uncalibrated imports across the region.</p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-1">
              <span className="text-amber-500 font-mono text-xs font-bold block">COMPLETED</span>
              <h3 className="text-4xl md:text-5xl font-black text-white">500+</h3>
              <p className="text-zinc-500 text-xs font-light">Custom commercial, hotel, and private layouts.</p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-1">
              <span className="text-amber-500 font-mono text-xs font-bold block">INSTALLED</span>
              <h3 className="text-4xl md:text-5xl font-black text-white">1,000+</h3>
              <p className="text-zinc-500 text-xs font-light">High-uptime calibrated iron stacks and cardio assets.</p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 text-left space-y-1">
              <span className="text-amber-500 font-mono text-xs font-bold block">LOCAL SLA</span>
              <h3 className="text-4xl md:text-5xl font-black text-white">99.8%</h3>
              <p className="text-zinc-500 text-xs font-light">Preventative spare components stored in Karen HQ.</p>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 11: FINAL PORTFOLIO CTA                    */}
      {/* ================================================= */}
      <section id="contact-portfolio" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
        
        {/* Background graphic elements */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200" 
            alt="Ultra Luxury Finished Athletic Space"
            className="w-full h-full object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-505 text-amber-505 text-amber-500 block font-mono">
              LAUNCH CORE COMMISSION
            </span>
            <h2 className="text-3xl md:text-6xl font-black tracking-tight text-white leading-none">
              Ready to construct <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                your landmark facility?
              </span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
              Partner with East Africa's leading wellness architects. Submit your coordinates or request a complimentary site layout review.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            
            {/* Quick Route coordinates */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-zinc-100">Direct Route desk</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Converse directly with a Kenya-certified layout engineer. No sales script loops or boring retail copy. Honest structural planning.
                </p>
              </div>

              {/* THREE CONVERTIBLE CALL ACTIONS */}
              <div className="space-y-3">
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full p-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer font-mono"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Consult directly on WhatsApp</span>
                </button>

                <button 
                  onClick={() => {
                    const el = document.getElementById("lead-card-form");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full p-4 rounded-2xl bg-white hover:bg-amber-500 hover:text-zinc-950 active:scale-98 text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Request Custom layout quote</span>
                </button>

                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-xs space-y-2 font-mono text-zinc-400">
                  <span className="text-[10px] font-bold text-amber-500 uppercase block pb-1 border-b border-zinc-850">DIRECT COORDINATES //</span>
                  <p>TEL: <a href="tel:+254712345678" className="hover:text-amber-500 font-bold text-zinc-200">0712 345 678</a></p>
                  <p>EMAIL: <a href="mailto:projects@fitnesssolutions.co.ke" className="hover:text-amber-500 font-bold text-zinc-200">projects@fitnesssolutions.co.ke</a></p>
                  <p>SUITE: Halmstad House, Karen Bypass, Nairobi</p>
                </div>
              </div>
            </div>

            {/* Structured Card Request forms */}
            <div id="lead-card-form" className="lg:col-span-7 bg-zinc-900/60 backdrop-blur-md border border-zinc-850 p-8 rounded-[2rem] shadow-2xl relative w-full">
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
                      <span className="text-[9px] font-mono text-amber-500 font-extrabold uppercase">FS-PRO SECURE DATA CORE</span>
                      <h3 className="text-xl font-bold text-white uppercase tracking-tight">Request Architectural Audit</h3>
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
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                          placeholder="David Ondari"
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
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                          placeholder="+254 7..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">organization name</label>
                        <input 
                          type="text" 
                          name="org"
                          value={formData.org}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                          placeholder="Luxury Hotel Serena / Private Residence"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">PROJECT TYPE</label>
                        <select 
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-amber-500 transition-colors"
                        >
                          <option value="Luxury Hotel Gym">Luxury Hotel Gym Suite</option>
                          <option value="Corporate Center">Corporate Wellness Hub</option>
                          <option value="Commercial Complex">Commercial Peak Club</option>
                          <option value="Residential Gym">Apartment Custom Gym</option>
                          <option value="Private Home Sanctuary">Private Private Space</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block pb-1">Dimension coordinates or details (m²)</label>
                      <textarea 
                        name="details"
                        rows={3}
                        value={formData.details}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                        placeholder="approx 120m² penthouse layout requested..."
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-amber-500 hover:bg-white text-zinc-900 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer font-mono"
                    >
                      <span>Submit Strategic Proposal Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
                      <Check className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Coordinates Registered</h3>
                      <p className="text-zinc-400 text-xs max-w-sm mx-auto mt-2">
                        Thank you, <span className="font-bold text-white">{formData.fullName}</span>. Your request for a <span className="text-amber-400 font-bold">{formData.projectType}</span> layout review has been recorded.
                      </p>
                    </div>

                    <div className="p-4 bg-zinc-950 rounded-2xl max-w-sm mx-auto border border-zinc-850 text-left space-y-1.5 text-[10px] font-mono text-zinc-400">
                      <p className="text-amber-500 font-extrabold uppercase">NEXT STEPS:</p>
                      <p>1. Call validation to <span className="text-white font-bold">{formData.tel}</span> inside 4 hours.</p>
                      <p>2. Generation of customized 3D spatial templates.</p>
                      <p>3. Site visit schedule clearance from Nairobi.</p>
                    </div>

                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                    >
                      Modify Registry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Apple style calibration coordinates footer */}
          <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4 text-left">
            <div>SYSTEM COMPILED: B2B Portfolio Interface • Kenya Calibration Core • Verified Operations Register</div>
            <div>EMOTIONAL CLOSURE: Irresistible desire to commission • Risk mitigation absolute</div>
          </div>

        </div>
      </section>

    </div>
  );
}
