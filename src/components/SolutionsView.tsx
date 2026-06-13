import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Map, 
  Layers, 
  Wrench, 
  Cpu, 
  ArrowRight, 
  Activity, 
  Sparkles, 
  Check, 
  Send, 
  PhoneCall, 
  FileSpreadsheet, 
  Building, 
  Hotel, 
  User, 
  GraduationCap, 
  Home, 
  Briefcase,
  Layers3,
  Calendar,
  Compass,
  Hammer,
  Clock,
  ExternalLink,
  ChevronRight
} from "lucide-react";

export default function SolutionsView({ onViewHome }: { onViewHome: () => void }) {
  // Contact state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    org: "",
    projectType: "Corporate",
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
      alert("Please provide your name and telephone contact.");
      return;
    }
    setFormSubmitted(true);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Hello Fitness Solutions Kenya. I am interested in your solutions for dynamic ${formData.projectType || 'projects'}.`);
    window.open(`https://wa.me/254700000000?text=${message}`, "_blank");
  };

  // Section 9: Our Process Steps
  const processSteps = [
    {
      num: "01",
      title: "Consultation & Structural Blueprint",
      desc: "We analyze your spatial volume, subfloor acoustic rating, load limits, and user profiles. We diagnose physical layout limits before proposing a single equipment asset."
    },
    {
      num: "02",
      title: "Strategic Spatial Planning",
      desc: "Our architectural planners generate optimized traffic flow layouts, mapping high-impact weight drops and visual clear lines to balance density with elegant movement."
    },
    {
      num: "03",
      title: "Bespoke 3D Facility Design",
      desc: "Using state-of-the-art computer-aided design tools, we create high-fidelity walkthroughs so you experience the textures, light, and distances digitally."
    },
    {
      num: "04",
      title: "Biomechanical Product Curation",
      desc: "Authorized brand selection optimized for user stature, cartilage preservation, and motor resistance paths. Every machine is tailored for biomechanical integrity."
    },
    {
      num: "05",
      title: "Precision Logistics & Delivery",
      desc: "Our secure transport network guarantees shock-proof delivery of high-value calibrated frames directly from warehouses in Nairobi to your venue."
    },
    {
      num: "06",
      title: "Laser-Aligned Installation",
      desc: "Direct certified mechanics execute concrete anchoring, perfect horizontal levelling, and electronic tension calibration with zero structural deviation."
    },
    {
      num: "07",
      title: "Ongoing Sovereign Care SLA",
      desc: "Proactive preventative maintenance including cable diagnostic tests, structural alignment reviews, and immediate priority response intervals."
    }
  ];

  // Section 11: Case Studies
  const caseStudies = [
    {
      id: "serena",
      title: "Serena Hospitality Suite",
      location: "Nairobi",
      desc: "Sub-floor acoustics correction and bespoke cardiovascular layouts designed to protect guest comfort in corporate meeting suites located directly lower.",
      result: "100% Acoustic Isolated & Guest Satisfaction High",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "safaricom",
      title: "Safaricom Elite Wellness",
      location: "HQ Campus, Nairobi",
      desc: "A fully integrated digital corporate lounge containing high-density resistance zones, connected server telemetry, and smart card check-ins.",
      result: "65% Employee Adoption Boost in 6 Months",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "alpha",
      title: "Alpha Peak Commercial Center",
      location: "Kilimani",
      desc: "An 18-hour continuous heavy-volume athletic complex formatted with Halmstad-spec multi-axis steel grids, high-impact rubber zones, and luxury lockers.",
      result: "Zero Structural Cable Failures Post-Launch",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="bg-zinc-950 text-white min-h-screen overflow-hidden font-sans select-none">
      
      {/* ================================================= */}
      {/* SECTION 1: PAGE HERO                              */}
      {/* ================================================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-32 px-6 md:px-12 overflow-hidden border-b border-zinc-900">
        {/* Background Image with intense high-end vignette */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1600" 
            alt="Breathtaking Luxury Fitness Environment" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950" />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(9,9,11,0.95) 100%)" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            {/* Fine Header badge */}
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-505 text-amber-500 block">
              PORTFOLIO OF SERVICES // ARCHITECTURAL KINETICS
            </span>
            <div className="h-px bg-zinc-800 w-24" />
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight">
              State-Of-The-Art <span className="font-semibold text-amber-500">Gym Design</span> & High-End <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                Fitness Facility Solutions in Kenya.
              </span>
            </h1>
            
            <p className="text-zinc-400 text-sm md:text-lg font-light leading-relaxed max-w-2xl">
              We deliver complete, certified gym installation in Kenya alongside professional 3D layout blueprints, acoustic design, and biomechanical planning. We partner with hotels, corporates, developers, and premium residences to build spaces that perform.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#lead-assessment"
                className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2"
              >
                <span>Request Core Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button 
                onClick={onViewHome}
                className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-950/90 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                View Live Projects
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 bg-zinc-950/80 border border-zinc-900 rounded-[2rem] p-8 space-y-6 hidden lg:block backdrop-blur-md">
            <span className="text-[10px] tracking-widest text-zinc-500 font-mono font-bold uppercase block pb-2 border-b border-zinc-900">SYSTEM CERTIFICATIONS</span>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/10 text-amber-500 rounded-xl">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-200">Professional Installation</p>
                  <p className="text-[10px] text-zinc-500">Certified Halmstad & Cesena mechanics</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/10 text-amber-500 rounded-xl">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-200">Technical Support</p>
                  <p className="text-[10px] text-zinc-500">Instant spare access & 24hr emergency SLA</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/10 text-amber-500 rounded-xl">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-200">Commercial Grade Curation</p>
                  <p className="text-[10px] text-zinc-500">Zero-tolerance triple-cured carbon components</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/10 text-amber-500 rounded-xl">
                  <Map className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-200">Nationwide Sovereign Care</p>
                  <p className="text-[10px] text-zinc-500">Service centers across Kenya, Mombasa & Nakuru</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* SECTION 2: INTRODUCTION                           */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                BEYOND BOX SUPPLY
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                More than equipment. <br />
                <span className="font-semibold text-zinc-100">Dynamic system integration.</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Many assume a fitness project is merely about dragging iron stacks and treadmills into a vacant concrete room. This shortcut damages properties and risks injury. A premium facility is a carefully tuned biometric engine.
              </p>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">
                We design with complete spatial geometry: optimizing air flow velocity, subfloor vibration dampening thresholds, and direct screen sight-lines that keep users immersed. We govern every variable from structural feasibility to lifetime preventative tune-ups.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[380px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="Corporate and Architectural Layout Design Review" 
                  className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Information window overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 p-5 bg-zinc-950/90 backdrop-blur-md rounded-2xl border border-zinc-850 text-left space-y-1 text-[10px] font-mono text-zinc-400">
                  <span className="text-amber-500 font-extrabold block">TECHNICAL DESIGN PARAMETER</span>
                  <p>In-situ testing for acoustic waves. We calibrate sound isolation plates, spatial vectors, and mechanical anchor tolerances.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 3: HOME GYM SOLUTIONS                     */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 lg:order-2 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                PERSONAL REFUGE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Home Gym sanctuaries. <br />
                <span className="font-semibold text-zinc-100">Refined for personal performance.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Step away from standardized commercial layouts. We craft exquisite private training gyms designed strictly around your body's biometric metrics, your lifestyle preferences, and your house's physical architecture.
              </p>
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl text-xs space-y-2 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Custom footprint space-optimization reviews</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Low-noise acoustic weight plates design</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Tailored upholstery stitching matching your interior design</span>
                </div>
              </div>

              <a 
                href="#lead-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
              >
                <span>Design Your Private Sanctuary</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[420px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" 
                  alt="Luxury Home Gym Sanctuaries" 
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
                <div className="absolute top-6 left-6 bg-zinc-950/90 border border-zinc-800 px-3 py-1.5 rounded-lg text-[9px] font-mono tracking-widest uppercase text-amber-500">
                  COMMITTED DESIGN MOCKUP
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 4: HOTEL FITNESS CENTRES                  */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                HOSPITALITY ELEVATION
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Hotel fitness centres. <br />
                <span className="font-semibold text-zinc-100">Bespoke guest retreat suites.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Five-star hospitality expects zero friction. We design quiet wellness lounges that act as premium amenities, attracting corporate travelers, high-value guests, and enhancing your brand's regional prestige.
              </p>
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl text-xs space-y-2 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Interactive Bluetooth equipment with user tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Shock-absorbing layered subfloors restricting noise</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Robust support response minimizing visitor friction</span>
                </div>
              </div>

              <a 
                href="#lead-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
              >
                <span>Request Hospitality Layout Blueprint</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[420px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800" 
                  alt="Elite Resort Health Suite" 
                  className="w-full h-full object-cover grayscale contrast-120 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 5: COMMERCIAL FITNESS CENTRES             */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 lg:order-2 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                SCALE AND REVENUE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Commercial clubs. <br />
                <span className="font-semibold text-zinc-100">Heavy duty athletic performance.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Operating a public training club is a mechanical race. Your frames must endure massive hourly loads, continuous sweat exposure, and heavy manual adjustments. We supply heavy-duty structural rigs calibrated for lifetime endurance.
              </p>
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl text-xs space-y-2 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Multi-pile frame structures featuring heavy structural steel</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Space layout strategies protecting high-traffic zones</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Emergency direct dispatch mechanics securing continuous uptime</span>
                </div>
              </div>

              <a 
                href="#lead-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
              >
                <span>Calibrate Your Commercial Space</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[420px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Commercial Club" 
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 6: APARTMENT FITNESS FACILITIES            */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                PROPERTY PREMIUM
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Apartment developments. <br />
                <span className="font-semibold text-zinc-100">Retaining residents with elite design.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                B2B real-estate developers in Nairobi are using premier wellness architecture to separate luxury coordinates from generic flats. We construct efficient multi-user fitness packages that attract families and command high rent margins.
              </p>
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl text-xs space-y-2 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Maximum efficacy layout designed for limited sizes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Heavy-stability frames needing minimal physical oversight</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Custom access and safety protocols for multi-family complexes</span>
                </div>
              </div>

              <a 
                href="#lead-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
              >
                <span>Upgrade Property Asset Value</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[420px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" 
                  alt="Elite Residential Complex Fitness" 
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 7: SCHOOLS & INSTITUTIONS                */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 lg:order-2 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                NEXT GEN SAFETY
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Academic & institutions. <br />
                <span className="font-semibold text-zinc-100">Safe athletic growth foundations.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Academic athletic frameworks require rigorous safety configurations. We design mechanical training fields that prevent skeletal fatigue while supporting team training, young muscle adaptation, and absolute impact tracking.
              </p>
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl text-xs space-y-2 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500" />
                  <span>Enclosed weight tracks preventing finger/crush injuries</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500" />
                  <span>Ergonomic biomechanical routes preventing spinal overload</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-500" />
                  <span>Chemical-resistant materials certified for easy disinfection</span>
                </div>
              </div>

              <a 
                href="#lead-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
              >
                <span>Request Institution Blueprint Guidance</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[420px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800" 
                  alt="Tactical Institution Training Space" 
                  className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 8: CORPORATE WELLNESS CENTRES             */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-905 border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                WORKPLACE OPTIMIZATION
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Corporate wellness complexes. <br />
                <span className="font-semibold text-zinc-100">Elevating staff morale & focus.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Safaricom and top corporate leaders trust Fitness Solutions to format private workplace wellness suites. We minimize workspace fatigue, helping employees transition smoothly from desktop tasks back to positive physical motion.
              </p>
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl text-xs space-y-2 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Cardiovascular systems pairing with employee wearable devices</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Postural recovery accessories targeting shoulder and lower back pain</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Integrated space flows encouraging fast 30-minute express training</span>
                </div>
              </div>

              <a 
                href="#lead-assessment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
              >
                <span>Request Workplace Study Detail</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-zinc-900 h-[420px] group shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="High Tech Corporate Wellness Desk" 
                  className="w-full h-full object-cover grayscale contrast-120 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 9: OUR PROCESS                            */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        
        {/* Aesthetic layout lines */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-zinc-900 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-zinc-900 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                STRATEGIC PIPELINE
              </span>
              <div className="h-px bg-zinc-800 w-16" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Our design journey. <br />
                <span className="font-semibold text-zinc-100 font-sans">From blueprint to active handoff.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-8 text-left">
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                We handle the fragmentation of using multiple builders. Our unified team guides you safely through every single mechanical draft coordinate to guarantee absolute safety and performance standards.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-left">
            {processSteps.map((step, idx) => (
              <div 
                key={step.num}
                className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 transition-all duration-300 flex flex-col justify-between h-[340px] hover:border-amber-500/40 group"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-xs font-bold text-amber-500">PHASE // {step.num}</span>
                  <div className="p-2.5 bg-zinc-900 rounded-xl group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                    <Sparkles className="w-4 h-4 stroke-[1.5]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-zinc-200 group-hover:text-white transition-colors">{step.title}</h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">{step.desc}</p>
                </div>

                <div className="pt-4 border-t border-zinc-900/60 text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  EXECUTION SLA: CERTIFIED PROCESS &bull; FS-PRO
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 10: WHY FITNESS SOLUTIONS                 */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                TRUST PARAMETERS
              </span>
              <div className="h-px bg-zinc-800 w-16" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                An absolute standard <br />
                <span className="font-semibold text-zinc-100">of B2B operational confidence.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-8 text-left">
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                We protect client investments by keeping custom mechanical components fully in stock inside Nairobi headquarters. This removes standard international delays, keeping your facility running continuously at 99.8% mechanical uptime.
              </p>
            </div>
          </div>

          {/* Curation Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            
            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950/40 relative group hover:border-zinc-800 transition-colors">
              <div className="p-3 bg-zinc-900 text-amber-500 rounded-xl w-fit">
                <Briefcase className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-zinc-200 mt-6 mb-2">Experienced Industry Professionals</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                Our founders and advisors are gym veterans with 15+ years formatting health sanctuaries throughout East Africa.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950/40 relative group hover:border-zinc-800 transition-colors">
              <div className="p-3 bg-zinc-900 text-amber-500 rounded-xl w-fit">
                <Cpu className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-zinc-200 mt-6 mb-2">Biomechanical Engineering Expertise</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                We understand anatomical loads. Our equipment alignments minimize joint cartilage wear and prioritize skeletal protection.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950/40 relative group hover:border-zinc-800 transition-colors">
              <div className="p-3 bg-zinc-900 text-amber-500 rounded-xl w-fit">
                <Hammer className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-zinc-200 mt-6 mb-2">Laser-Aligned Installation</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                We reject manual guesswork. Our mechanics employ professional lasers to secure perfect axis leveling and subfloor balance.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950/40 relative group hover:border-zinc-800 transition-colors">
              <div className="p-3 bg-zinc-900 text-amber-500 rounded-xl w-fit">
                <Wrench className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-zinc-200 mt-6 mb-2">Sovereign Preventative Maintenance</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                Proactive adjustments, cable scans, and software telemetry keep your investment intact and functioning flawlessly.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950/40 relative group hover:border-zinc-800 transition-colors">
              <div className="p-3 bg-zinc-900 text-amber-500 rounded-xl w-fit">
                <Map className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-zinc-200 mt-6 mb-2">Complete Nationwide Coverage</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                From Nairobi to Eldoret, Nakuru, Kisumu, and Mombasa. Our rapid mechanics drive priority intervals directly to you.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950/40 relative group hover:border-zinc-800 transition-colors">
              <div className="p-3 bg-zinc-900 text-amber-500 rounded-xl w-fit">
                <Compass className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-zinc-200 mt-6 mb-2">Customized Spatial Solutions</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                We avoid template copying. Every viewport, path, color, and textile is structured to complement your workspace atmosphere.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 11: CASE STUDY PREVIEW                    */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 text-left gap-4">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                FIELD OPERATIONS RECORD
              </span>
              <div className="h-px bg-zinc-800 w-16" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Architectural monuments. <br />
                <span className="font-semibold text-zinc-100">Primacy in actual construction.</span>
              </h2>
            </div>
            <button 
              onClick={onViewHome}
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-bold uppercase tracking-wider text-zinc-200 cursor-pointer"
            >
              <span>Explore All Archive Project Logs</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {caseStudies.map((work) => (
              <div 
                key={work.id}
                className="group relative rounded-3xl border border-zinc-900 bg-zinc-950 overflow-hidden shadow-xl"
              >
                <div className="h-[240px] overflow-hidden relative">
                  <img 
                    src={work.image} 
                    alt={work.title} 
                    className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-zinc-950/90 border border-zinc-800 px-3 py-1 rounded text-[8.5px] font-mono text-zinc-400 uppercase tracking-wider">
                    {work.location}
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <h3 className="text-lg font-bold text-zinc-100 group-hover:text-amber-500 transition-colors uppercase tracking-tight">
                    {work.title}
                  </h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">
                    {work.desc}
                  </p>
                  
                  <div className="pt-4 border-t border-zinc-900 flex items-center gap-2 text-[10px] font-mono text-emerald-500 font-extrabold uppercase bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">
                    <Check className="w-4 h-4" />
                    <span>OUTCOME: {work.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 12: FINAL PLAN CTA & CORE ASSESSMENT       */}
      {/* ================================================= */}
      <section id="lead-assessment" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
        
        {/* Background finished setup graphic backdrop */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200" 
            alt="Completed Premium Gym Coordinates"
            className="w-full h-full object-cover grayscale contrast-150"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              PREMIER PROJECT DECK
            </span>
            <h2 className="text-3xl md:text-6xl font-black tracking-tight text-white leading-none">
              Ready to construct <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                an elite wellness monument?
              </span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
              Partner with Kenya's premier fitness architects. Submit your floor plan dimensions below for a complimentary 3D feasibility study.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Action panel column */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-zinc-100">Direct Route desk</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  We maintain zero-barrier dispatch. Skip long commercial script loops; converse directly with a Kenya-certified facility planner.
                </p>
              </div>

              {/* THREE CONVERTIBLE ACTIONS */}
              <div className="space-y-3">
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full p-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Reach Instantly via WhatsApp</span>
                </button>

                <button 
                  onClick={() => {
                    const el = document.getElementById("lead-form-anchor");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full p-4 rounded-2xl bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 active:scale-98 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Request Bespoke Proposal Guide</span>
                </button>

                <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-left font-mono">
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-extrabold block mb-1.5">OFFICE COORDINATES //</span>
                  <div className="text-xs text-zinc-400 space-y-1">
                    <p>TEL: <span className="text-white hover:text-amber-500">0711 500 600</span> / <span className="text-white">0733 400 300</span></p>
                    <p>EMAIL: <span className="text-white">projects@fitnesssolutions.co.ke</span></p>
                    <p>HQ: Halmstad House, Karen Main Bypass, Nairobi, Kenya</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-900 font-mono text-[9px] text-zinc-500">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-500" />
                  <span>Complete liability clearance and building load reviews.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-500" />
                  <span>Feasibility feedback delivered within 24 hours.</span>
                </div>
              </div>
            </div>

            {/* Custom Lead Questionnaire Form */}
            <div id="lead-form-anchor" className="lg:col-span-7 bg-zinc-900/40 backdrop-blur-md rounded-[2rem] border border-zinc-850 p-8 shadow-2xl relative">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="solutions-lead-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 text-left"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400 font-extrabold block">B2B INITIATE FLOW</span>
                      <h3 className="text-xl font-bold text-zinc-100">Bespoke Proposal Consultation</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Full Name *</label>
                        <input 
                          type="text" 
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Bernard King'ori" 
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Telephone Number *</label>
                        <input 
                          type="tel" 
                          name="tel"
                          required
                          value={formData.tel}
                          onChange={handleInputChange}
                          placeholder="e.g. +254 711 500 600" 
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Organization Name / Venue</label>
                        <input 
                          type="text" 
                          name="org"
                          value={formData.org}
                          onChange={handleInputChange}
                          placeholder="e.g. Sarova Hotels" 
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Project Category Layout</label>
                        <select 
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-amber-500"
                        >
                          <option value="Home Gym">Home Gym Space</option>
                          <option value="Hospitality">Hotel or Resort Complex</option>
                          <option value="Commercial">Commercial Club Center</option>
                          <option value="Apartment">Apartment or Residential Complex</option>
                          <option value="Education">School or Athletic Academy</option>
                          <option value="Corporate">Corporate Workspace suite</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Floor measure detail & requirements</label>
                      <textarea 
                        name="details"
                        rows={3}
                        value={formData.details}
                        onChange={handleInputChange}
                        placeholder="e.g. Area metrics 120m², sub-ground level acoustics isolations required..."
                        className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-750 placeholder-zinc-650 focus:outline-none focus:border-amber-500 resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-amber-500 hover:bg-white text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer font-sans"
                    >
                      <span>Submit Strategic Study Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                    
                    <p className="text-[9px] font-mono text-zinc-500 text-center uppercase tracking-wider">
                      Your spatial variables are logged securely in Nairobi Headquarters. feasibility dispatch within 24 hours.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="solutions-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-550 bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
                      <Check className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white">Study Registered</h3>
                      <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                        Thank you, <span className="text-white font-bold">{formData.fullName}</span>. Your request for a <span className="text-amber-500 font-bold">{formData.projectType}</span> feasibility analysis is securely queued.
                      </p>
                    </div>

                    <div className="p-4 bg-zinc-950 rounded-2xl max-w-sm mx-auto text-left space-y-1 text-[10px] font-mono text-zinc-400 border border-zinc-900">
                      <span className="text-amber-500 font-bold block">LOGGED COORDINATES:</span>
                      <p>Validation: Active outbound queue &bull; {formData.tel}</p>
                      <p>SLA Review: 3D CAD modeling within 18 hour schedule</p>
                      <p>Dispatch: Direct on-site physical study coordination</p>
                    </div>

                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                    >
                      Modify parameters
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
