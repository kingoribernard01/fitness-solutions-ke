import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  Heart,
  Target,
  Award,
  Users,
  Building,
  GraduationCap,
  Briefcase,
  Home,
  ChevronRight,
  MessageSquare,
  Sparkles,
  Zap,
  Activity,
  HeartHandshake,
  Clock,
  MapPin,
  Wrench,
  ThumbsUp,
  Sliders,
  DollarSign,
  HelpCircle
} from "lucide-react";

export default function AboutView({ onViewHome }: { onViewHome: () => void }) {
  const [activeStoryStage, setActiveStoryStage] = useState<number>(0);
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  
  // Custom states for interactive contact form
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    org: "",
    projectType: "Hotel Fitness Space",
    tel: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.tel) {
      alert("Please enter both your name and mobile coordinates is required for safe delivery of project estimates.");
      return;
    }
    setFormSubmitted(true);
  };

  const handleWhatsAppRoute = () => {
    const text = encodeURIComponent(`Hello Fitness Solutions Kenya team, I would like to consult on an upcoming project: ${formData.projectType}.`);
    window.open(`https://wa.me/254700000000?text=${text}`, "_blank");
  };

  const storyStages = [
    {
      year: "2011",
      title: "The Genesis",
      headline: "Recognizing a Void in Technical Integrity",
      description: "In 2011, Kenya's fitness market was dominated by general importers selling non-regulated home-use treadmills to commercial operators. Equipment broke down prematurely, replacement parts were non-existent, and architectural planning was completely ignored. Fitness Solutions was established with a singular, uncompromising vision: to introduce genuine commercial-grade equipment back-stopped by heavy engineering expertise and rigorous service-level agreements."
    },
    {
      year: "2015",
      title: "The Shift",
      headline: "Evolving Into Multi-Disciplinary Consultants",
      description: "We realized that supplying steel was only ten percent of the problem. Clients were pouring concrete slabs too weak for heavy dumbbell racks and neglecting spatial acoustics. We expanded our core team to include biomechanical engineers, space planning draftsmen, and professional installation specialists. Fitness Solutions stopped being an equipment vendor and became an accredited spatial design house."
    },
    {
      year: "2019",
      title: "Overcoming Adversity",
      headline: "The Regional Supply Chain Standard",
      description: "As global supply models locked down, Fitness Solutions invested heavily in establishing major warehousing coordinates in Nairobi and Mombasa. While rival importers shuttered due to container shortages, we maintained a constant inventory of ready-to-deploy multi-gym cages, thick shock rubber, and pristine biomechanical selectors. This strategic foresight solidified us as East Africa's most dependable tier-one partner."
    },
    {
      year: "2026",
      title: "The Present Day",
      headline: "East Africa's Premiere Wellness Architect",
      description: "Today, Fitness Solutions operates across multiple national borders, powering athletic facilities inside state houses, five-star luxury tourist resorts along the coast, international corporate headquarters, and bespoke private estates in Karen, Runda, and Muthaiga. We have successfully completed over 500 prestigious installations, elevating the baseline of human performance and structural durability across the region."
    }
  ];

  const valueItems = [
    {
      title: "Integrity",
      desc: "Our word is a structural covenant. We recommend hardware calculated for real traffic, never for quick margins, and we deliver transparent timelines on all ocean-freighted assets.",
      icon: ShieldCheck,
      vibe: "Sovereign Trust"
    },
    {
      title: "Excellence",
      desc: "Every weld inspected, every bearing oiled. We enforce a 0.2mm precision tolerances across all heavy duty steel frames, ensuring zero-slop motion arcs.",
      icon: Award,
      vibe: "Impeccable Engineering"
    },
    {
      title: "Innovation",
      desc: "We bridge architecture and biological mechanics. From soundproofing high-rise concrete slabs to configuring self-generating green generator suites.",
      icon: Sparkles,
      vibe: "Forward Progress"
    },
    {
      title: "Customer Focus",
      desc: "We live on your floor. Our rapid response system allocates experienced service specialists to any commercial site within 24 hours of technical dispatch.",
      icon: HeartHandshake,
      vibe: "Absolute Kinship"
    },
    {
      title: "Reliability",
      desc: "Uptime is a crucial metric. Our preventative maintenance protocols prevent wear cycles, guaranteeing your wellness suite is perpetually operational.",
      icon: Clock,
      vibe: "Unshakable Uptime"
    },
    {
      title: "Quality",
      desc: "We source exclusively from top-tier fabrication plants employing double-cured electrostatic powder coats, military-grade cable cores, and double-stitched leather pads.",
      icon: Zap,
      vibe: "Tier-One Caliber"
    }
  ];

  const processSteps = [
    {
      num: "01",
      title: "Discovery",
      headline: "Aesthetic & Structural Profiling",
      body: "We conduct exhaustive multi-hour interviews to define expected member capacities, peak traffic patterns, ambient noise tolerances, and structural slab engineering constraints. We listen to your vision before touching a blueprint."
    },
    {
      num: "02",
      title: "Planning",
      headline: "Spatial Routing & Flow Mapping",
      body: "Our planning experts compile comprehensive zoning pathways. We calculate ideal walkways, safety fields around running machines, and locate proper electrical outputs to eradicate hazardous visual cable lines on the gym floor."
    },
    {
      num: "03",
      title: "Design",
      headline: "High-Fidelity Virtual Spatial Plans",
      body: "Using custom CAD software, we map your room in high-fidelity layouts. This allows you and your architects to preview exact equipment locations, sightlines, color pairings, lighting levels, and dynamic kinetic flow paths before fabrication."
    },
    {
      num: "04",
      title: "Equipment Selection",
      headline: "Custom-Tailured Mechanical Specification",
      body: "Rather than pushing generic bundles, we spec the absolute ideal cardio decks, variable resistance weight stacks, knurled free weights, and non-porous acoustic flooring tiles that align perfectly with your facility's profile."
    },
    {
      num: "05",
      title: "Delivery",
      headline: "Pristine Logistics & Protective In-Transit Routing",
      body: "Our heavy shipping crews dispatch assets in protective double-walled packaging using dedicated, secure transport vehicles. From port clearance to offloading, we guarantee your high-end equipment remains fundamentally flawless."
    },
    {
      num: "06",
      title: "Installation",
      headline: "Rigorous Precision Assembly",
      body: "Accumulating a decade of field mastery, our master technicians assemble and calibrate every component. We bolt, balance, slide-test, and run telemetry checks on each system until the entire facility mirrors architectural blueprints."
    },
    {
      num: "07",
      title: "Support",
      headline: "Proactive Guard Maintenance & Lifetime SLA Support",
      body: "We stay after the launch. Through regular preventative maintenance schedules, spare part stock-buffering, and 24-hour on-call support team availability, we protect your hardware investment for decades to come."
    }
  ];

  return (
    <div className="bg-zinc-950 text-white min-h-screen overflow-hidden font-sans antialiased text-left selection:bg-amber-500 selection:text-zinc-950">
      
      {/* ================================================= */}
      {/* SECTION 1: PAGE HERO                              */}
      {/* ================================================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-32 px-6 md:px-12 overflow-hidden border-b border-zinc-900">
        
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=1600" 
            alt="Completed Premium Fitness Environment" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-[0.2]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(9,9,11,0.95) 100%) pointer-events-none" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 w-full text-left space-y-8">
          
          <div className="space-y-8">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              THE INTEGRITY STATEMENT
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight">
              An Elite <span className="font-semibold text-amber-500">Fitness Equipment Company</span> and Provider of <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                Bespoke Fitness Solutions in Kenya.
              </span>
            </h1>
            
            <p className="text-zinc-400 text-sm md:text-lg font-light leading-relaxed max-w-2xl">
              For over a decade, Fitness Solutions Kenya has helped organizations, developers, hospitality brands, and residential operators across East Africa create high-end fitness environments configured for long-term physiological optimization and success.
            </p>

            {/* TRUST INDICATORS ROW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-900/80 max-w-3xl">
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">15+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Professional Installation</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Technical Support</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Nationwide Service</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#/projects"
                className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 font-sans"
              >
                <span>Our Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#/contact"
                className="px-6 py-4 rounded-full border border-zinc-855 bg-zinc-950/95 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold uppercase tracking-widest transition-all text-center"
              >
                Contact Us
              </a>
            </div>
          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* SECTION 2: WHO WE ARE                             */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                BEYOND HARDWARE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                More Than Equipment. <br />
                <span className="font-semibold text-zinc-100">We Build Fitness Environments.</span>
              </h2>
              <div className="h-px bg-amber-500/50 w-16" />
              
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Fitness Solutions Kenya does not simply import iron and drop it at your doorstep. We are spatial planners, functional design consultants, and biomechanical advisors. We look at every upcoming project as an architectural organism, assessing acoustic subflooring, traffic durability ratios, anatomical trajectory matching, and maintenance schedules.
              </p>
              
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                We empower property developers, corporate boards, schools, and private homeowners to:
              </p>

              {/* INTEGRATED ECO-SYSTEM CAPABILITIES */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                {[
                  { name: "Plan", label: "01 Spatial Mapping" },
                  { name: "Design", label: "02 CAD Rendering" },
                  { name: "Equip", label: "03 Bio-Sourcing" },
                  { name: "Install", label: "04 Pro Assembly" },
                  { name: "Maintain", label: "05 Life-Cycle Care" },
                  { name: "Support", label: "06 Rapid SLA" }
                ].map((step, idx) => (
                  <div key={idx} className="p-3 bg-zinc-900/50 border border-zinc-900 rounded-xl flex flex-col justify-between">
                    <span className="text-amber-500 font-mono text-[10px] font-bold block">{step.label}</span>
                    <span className="text-white font-semibold text-sm mt-1">{step.name}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-6">
                <a 
                  href="#/solutions"
                  className="text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Explore Solutions Deck</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[400px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-2xl bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800" 
                alt="Our creative team in deep planning discussions" 
                className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 p-3 bg-zinc-950/95 border border-zinc-900 rounded-xl text-[9px] font-mono text-zinc-450">
                NAIROBI HQ // DRAFTING DECK 04
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 3: OUR STORY (INTERACTIVE TIMELINE)       */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                ORIGIN STORY
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Our Journey
              </h2>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Click through our core growth phases to understand how we set the baseline for performance and commercial trust in East Africa.
              </p>

              {/* TIMELINE INDEX LIST */}
              <div className="flex flex-col gap-2 pt-4">
                {storyStages.map((stage, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStoryStage(idx)}
                    className={`flex items-center justify-between p-4 rounded-xl text-left transition-all border ${
                      activeStoryStage === idx 
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-500 font-bold" 
                        : "bg-zinc-900/30 border-zinc-900 text-zinc-500 hover:text-zinc-350"
                    }`}
                  >
                    <span className="font-mono text-xs">{`STAGE ${idx + 1} • ${stage.year}`}</span>
                    <span className="text-xs font-semibold uppercase">{stage.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* EXPANDED TIMELINE CARD DISPLAY */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStoryStage}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-zinc-900/40 border border-zinc-850 rounded-[2.5rem] p-8 md:p-12 space-y-8 text-left"
                >
                  <div className="flex items-center justify-between pb-6 border-b border-zinc-805 border-zinc-800">
                    <span className="text-6xl md:text-8xl font-black text-amber-500/20 font-mono tracking-tighter">
                      {storyStages[activeStoryStage].year}
                    </span>
                    <div className="text-right">
                      <span className="text-xs uppercase tracking-widest font-bold text-amber-400 font-mono block">GROWTH STAGE</span>
                      <span className="text-white text-lg font-bold uppercase">{storyStages[activeStoryStage].title}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-light text-white tracking-tight">
                      {storyStages[activeStoryStage].headline}
                    </h3>
                    <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed">
                      {storyStages[activeStoryStage].description}
                    </p>
                  </div>

                  {/* MINI PHOTOGRAPHY CORRECTIONS VIEWPORT */}
                  <div className="h-[260px] rounded-2xl overflow-hidden border border-zinc-800 relative bg-zinc-900">
                    <img 
                      src={
                        activeStoryStage === 0 
                          ? "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
                          : activeStoryStage === 1
                          ? "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
                          : activeStoryStage === 2
                          ? "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
                          : "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800"
                      }
                      alt={storyStages[activeStoryStage].title}
                      className="w-full h-full object-cover grayscale contrast-115 brightness-50"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 to-transparent p-4 flex justify-between items-center text-[10px] font-mono text-zinc-400">
                      <span>{`Kenya Regional Deployment Phase - Verified`}</span>
                      <span>{`SECURED // 100% SLA`}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 4: MISSION & VISION                       */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-12">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                CORPORATE MANDATE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Our Mission & Vision
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            
            {/* MISSION CARD */}
            <div className="bg-zinc-900/60 border border-zinc-850 rounded-[2rem] p-8 md:p-12 space-y-6 flex flex-col justify-between group hover:border-amber-500/20 transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="text-2xl md:text-3xl font-light tracking-tight text-white">Our Mission</h3>
                <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                  To empower organizations, developers, hospitality brands, and homeowners across East Africa by planning, design-mapping, and executing exceptional athletic platforms configured for absolute durability, flawless human biomechanics, and lifetime customer satisfaction.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800 space-y-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">CORE METRICS TRACKED:</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-mono">• 0.2mm Assembly Tolerance</span>
                  <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-mono">• 24hr Field Dispatch Response</span>
                </div>
              </div>
            </div>

            {/* VISION CARD */}
            <div className="bg-zinc-900/60 border border-zinc-850 rounded-[2rem] p-8 md:p-12 space-y-6 flex flex-col justify-between group hover:border-amber-500/20 transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="text-2xl md:text-3xl font-light tracking-tight text-white">Our Vision</h3>
                <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                  To become East Africa's most trusted fitness solutions partner—acknowledged by property developers, hospitality boards, elite athletes, and architects as the sovereign reference design and hardware standard for elite performance health and space planning.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800 space-y-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">TERRITORIAL TARGET:</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-mono">• Certified Regional Sourcing Hub</span>
                  <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-mono">• Kenya • Uganda • Tanzania</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 5: OUR VALUES                             */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                SYSTEM CONSTANTS
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                The Principles That Guide <br />
                <span className="font-semibold text-zinc-100">Everything We Do</span>
              </h2>
            </div>
          </div>

          {/* VALUES BENTO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            {valueItems.map((val, idx) => {
              const IconComponent = val.icon;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredValue(idx)}
                  onMouseLeave={() => setHoveredValue(null)}
                  className={`p-8 rounded-[2rem] border transition-all duration-500 flex flex-col justify-between h-[280px] ${
                    hoveredValue === idx
                      ? "bg-zinc-900 border-amber-500/20 shadow-xl translate-y-[-4px]"
                      : "bg-zinc-900/40 border-zinc-855"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        hoveredValue === idx ? "bg-amber-500 text-zinc-950" : "bg-zinc-950 text-amber-500 border border-zinc-800"
                      }`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500 uppercase">
                        {val.vibe}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white">{val.title}</h3>
                    <p className="text-zinc-400 text-xs font-light leading-relaxed">
                      {val.desc}
                    </p>
                  </div>

                  <span className="text-xs text-zinc-650 text-zinc-600 font-mono mt-4">
                    {`SYS_COORD_VAL // 0${idx + 1}`}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 6: WHAT MAKES US DIFFERENT                */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                THE STRATEGIC PILLARS
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Why Clients Choose <br />
                <span className="font-semibold text-zinc-150">Fitness Solutions</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                We reject standard transactional logistics in favor of institutional, structured advisory pathways designed to eliminate facility risk.
              </p>

              <div className="p-6 bg-zinc-900/60 border border-zinc-850 rounded-3xl space-y-3">
                <span className="text-[10px] font-mono text-amber-500 font-extrabold uppercase">THE TRUST MATRIX</span>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-mono">
                  All machinery has high-tension cables and bearing systems checked before dispatch. Our technical assurance is regional-leading.
                </p>
              </div>
            </div>

            {/* PILLARS DETAILS LIST */}
            <div className="lg:col-span-8 space-y-4">
              {[
                {
                  title: "Industry Expertise",
                  desc: "We own a full-time staff of certified layout engineers, spatial architects, and biomechanical advisors. We analyze peak user volume, weight loads, and ventilation flows rather than copy-pasting layouts."
                },
                {
                  title: "Professional Installation",
                  desc: "We never utilize sub-contracted hands. Our in-house technical team understands exact torque measurements, high-tension wire alignments, and anti-vibration rubber offsets down to the millimeter."
                },
                {
                  title: "Commercial Grade Equipment",
                  desc: "We exclusively source premium platforms tested for 12 hours of daily continuous operation, back-stopped by military-grade frame guarantees and electrostatic powder coatings."
                },
                {
                  title: "Long-Term Support",
                  desc: "Our maintenance specialists conduct site sweeps, supply authentic hardware alignments, and store critical spares dynamically inside regional depots to limit downtime."
                },
                {
                  title: "Customized Solutions",
                  desc: "From complex high-rise wellness environments to personal home gyms and bespoke wellness escapes, we configure each room for safety, visual flow, and anatomical comfort."
                },
                {
                  title: "Nationwide Reach",
                  desc: "Our transport network routes projects safely across Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, and into Kampala and Dar es Salaam with absolute tracking."
                },
                {
                  title: "Technical Excellence",
                  desc: "We integrate smart tracking and digital feedback telemetry options within our cardio stacks, bringing high-end Equinox and Technogym standards to local operators."
                }
              ].map((diff, idx) => (
                <div key={idx} className="p-8 bg-zinc-900/40 border border-zinc-855 rounded-3xl hover:border-amber-500/10 transition-all duration-300 text-left space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-amber-500 font-mono text-xs font-bold">{`[PILLAR 0${idx + 1}]`}</span>
                    <h3 className="text-lg font-bold text-white uppercase">{diff.title}</h3>
                  </div>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed pl-0 md:pl-20">
                    {diff.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 7: OUR EXPERTISE                          */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                VERTICAL SECTOR SKYLINE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Serving Diverse Industries
              </h2>
            </div>
          </div>

          {/* INDUSTRIES INTERACTIVE INTUITIVE EXPANSION GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            {[
              {
                title: "Hotels & Resorts",
                tag: "HOSPITALITY",
                desc: "We map elite guest experiences with silent cardio drives and compact biomechanical footprints tailored exclusively for boutique lodgings, coastal resorts, and 5-star hotel towers.",
                icon: Building,
                img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Commercial Gyms",
                tag: "HIGH VOLUME",
                desc: "Savage durability profiles built to sustain non-stop heavy traffic cycles. We spec industrial strength racks, modular cable cages, and wear-resistant polyurethane.",
                icon: Activity,
                img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Corporate Wellness Centres",
                tag: "ENTERPRISE",
                desc: "We elevate physical health parameters in workplace environments. Featuring quiet, beautiful curved runners and ergonomic self-generating power setups.",
                icon: Briefcase,
                img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Schools & Universities",
                tag: "INSTITUTIONAL",
                desc: "Rugged structural frameworks keeping academic campus gyms safe, organized, and optimized for explosive youth sports development.",
                icon: GraduationCap,
                img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Residential Developments",
                tag: "REAL ESTATE",
                desc: "Multi-tenant setups engineered to amplify structural asset value, with clear planning grids, minimal ambient noise bleed, and long lifecycle guarantees.",
                icon: Home,
                img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Government Institutions",
                tag: "NATIONAL STATIONS",
                desc: "Sovereign-level installations inside regional administrative headquarters and professional security outposts, built for raw output, durability, and physical testing.",
                icon: ShieldCheck,
                img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Private Home Gyms",
                tag: "BESPOKE MASTER",
                desc: "High-end luxury layouts engineered in private Runda or Karen residences. Merging top-grade biomechanics, matte-metal coatings, and elegant, floor-integrated turf tracks.",
                icon: Sparkles,
                img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600"
              }
            ].map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <div key={idx} className="bg-zinc-900/60 border border-zinc-850 rounded-[2rem] overflow-hidden group hover:border-amber-500/20 transition-all duration-300 flex flex-col justify-between h-[420px] text-left">
                  
                  {/* Image Backdrop top half */}
                  <div className="h-[180px] relative overflow-hidden bg-zinc-950">
                    <img 
                      src={ind.img} 
                      alt={ind.title} 
                      className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-105 transition-transform duration-700 brightness-75"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-zinc-950/80 border border-zinc-800 text-[9px] font-mono text-amber-500 font-bold uppercase tracking-widest">
                      {ind.tag}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-zinc-500">
                        <IconComp className="w-4 h-4 text-amber-500" />
                        <span className="text-[10px] uppercase tracking-wider font-mono">SECTOR CAPABILITY</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mt-1 uppercase">{ind.title}</h3>
                      <p className="text-zinc-450 text-zinc-400 text-xs font-light leading-relaxed mt-2 line-clamp-3">
                        {ind.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-805 border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>SEC_LEVEL // ARCH CERTIFIED</span>
                      <span className="group-hover:text-amber-500 transition-colors uppercase font-bold text-[9px]">View Project Gallery →</span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 8: OUR PROCESS                            */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900 mb-16">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                INTEGRATED LIFECYCLE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                How We Work
              </h2>
            </div>
          </div>

          {/* INTERACTIVE PROCESS PIPELINE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Steps Navigation */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              {processSteps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveProcessStep(idx)}
                  className={`p-5 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    activeProcessStep === idx 
                      ? "bg-amber-500/10 border-amber-500/30 text-white" 
                      : "bg-zinc-905 bg-zinc-900/40 border-zinc-900 text-zinc-500 hover:text-zinc-350"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-xs font-bold ${activeProcessStep === idx ? "text-amber-500" : "text-zinc-500"}`}>{step.num}</span>
                    <span className="text-sm font-semibold uppercase">{step.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeProcessStep === idx ? "text-amber-500 rotate-90" : "text-zinc-650"}`} />
                </button>
              ))}
            </div>

            {/* Current Step Description Card */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProcessStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="p-8 md:p-12 bg-zinc-900/60 border border-zinc-850 rounded-[2.5rem] space-y-6 text-left"
                >
                  <div className="flex items-center justify-between pb-6 border-b border-zinc-808 border-zinc-800">
                    <span className="text-xs uppercase tracking-widest font-mono font-bold text-amber-500">
                      {`STAGE ${processSteps[activeProcessStep].num} MODULE`}
                    </span>
                    <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                      CERTIFIED PROTOCOL
                    </span>
                  </div>

                  <h3 className="text-3xl font-light text-white tracking-tight">
                    {processSteps[activeProcessStep].headline}
                  </h3>
                  
                  <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed">
                    {processSteps[activeProcessStep].body}
                  </p>

                  <div className="p-4 bg-zinc-950/80 border border-zinc-850 rounded-2xl flex items-center gap-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                    <p className="text-[11px] font-mono text-zinc-400">
                      {`Estimated Stage Duration: Dynamic tracking depending on target space volume parameters.`}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 9: TEAM & CULTURE                         */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                MECHANICAL PURITY
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                People Behind <br />
                <span className="font-semibold text-zinc-150">The Projects</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                A pristine gymnasium layout is worthless without highly technical minds in the assembly uniform. Our core pride resides inside our in-house technicians, certified field assembly engineers, custom CAD space planning draftsmen, and dedicated client service coordinators. 
              </p>
              
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                By maintaining a direct-hire policy—completely rejecting generic third-party labor pools—we possess absolute control over assembly torque calibrations, safety line clearances, cable line offsets, and customer service delivery. Our team has installed over one-thousand high-grade devices with zero-tolerance mechanical slippage history.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-zinc-400 py-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>Certified Technicians Only</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>Rapid Mechanical Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>Problem Solving Core</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>Commitment to Excellence</span>
                </div>
              </div>
            </div>

            {/* CONFIDENT PHOTO WITHOUT ARTIFICIAL GRIN */}
            <div className="lg:col-span-6 relative h-[450px] rounded-[2rem] overflow-hidden border border-zinc-900 shadow-2xl bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&q=80&w=800" 
                alt="A passionate technician aligning high-gauge steel columns" 
                className="w-full h-full object-cover grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 to-transparent p-6 text-left space-y-2">
                <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[10px] font-mono text-amber-500 font-bold uppercase">
                  NAIROBI WAREHOUSE LOGISTICS COORD
                </span>
                <p className="text-white text-xs font-mono font-light">
                  "Equipment is static, but dynamic integrity is achieved purely through precise human hand assembly."
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 10: CLIENTS WE SERVE                      */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                CREDENTIAL LANDSCAPE
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Trusted By Leading Organizations
              </h2>
            </div>
          </div>

          {/* BRANDS TYPOGRAPHY MONOCHROME LOGO TILES */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-6">
            {[
              "Safaricom",
              "Serena Hotels",
              "Sarova Hotels",
              "National Assembly",
              "British Army Embakasi",
              "Karen Country Club",
              "Windsor Golf Club",
              "Canadian Embassy",
              "Aga Khan Sports Club",
              "Mombasa Sports Club"
            ].map((clientName, idx) => (
              <div 
                key={idx}
                className="p-8 bg-zinc-900/30 border border-zinc-900 rounded-2xl flex flex-col justify-between h-[150px] group hover:border-amber-500/20 transition-all duration-300"
              >
                <span className="text-amber-500 font-mono text-[9px] font-bold block">{`CLIENT DECK 0${idx + 1}`}</span>
                <span className="text-zinc-400 group-hover:text-white transition-colors text-sm md:text-base font-bold tracking-wider font-mono">
                  {clientName.toUpperCase()}
                </span>
                <span className="text-[10px] text-zinc-700 font-mono">NAIROBI // KEA COORD</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 11: STATISTICS                            */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                THE SCALE SYSTEM
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Historical Output Parameters
              </h2>
            </div>
          </div>

          {/* LARGE GRAPHIC STAT TILES */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 pt-6">
            {[
              { label: "Experience", count: "15+ Years", desc: "Forging spatial standards in East Africa since 2011" },
              { label: "Completed Projects", count: "500+", desc: "Bespoke setups fully operational and optimized" },
              { label: "Installations", count: "1000+", desc: "Premium heavy-gauge setups meticulously assembled" },
              { label: "East African Reach", count: "3 Nations", desc: "Powering setups across Kenya, Uganda, and Tanzania" },
              { label: "Industry Partner", count: "Accredited", desc: "The strategic blueprint supplier of leading developers" }
            ].map((stat, idx) => (
              <div key={idx} className="p-8 bg-zinc-900/60 border border-zinc-850 rounded-[2rem] space-y-4 flex flex-col justify-between h-[250px] hover:border-amber-500/20 transition-all duration-300">
                <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">
                  {`METRIC // 0${idx + 1}`}
                </span>
                
                <div className="space-y-1">
                  <span className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white block tracking-tight font-mono">
                    {stat.count}
                  </span>
                  <span className="text-white text-xs font-bold uppercase font-mono block">
                    {stat.label}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-light">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 12: CLIENT TESTIMONIALS                   */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-905 border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                PEER-LEVEL SECURITY
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Client Testimonials
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
            {[
              {
                quote: "Fitness Solutions delivered absolute clarity from the early CAD mapping phases right up to our active guest launch. Their installation specialists worked alongside our interior team to isolate acoustic flooring, ensuring zero vibration bleed into the luxury suites below. Their preventative maintenance support continues to protect our five-star spatial investment.",
                author: "Dennis Kamau",
                role: "General Manager",
                org: "Serene Leisure Hotels",
                tag: "HOSPITALITY LEAD"
              },
              {
                quote: "When designing our high-rise wellness platform, heavy slab load tolerances were a major concern. Fitness Solutions did not try to push basic packages—their engineers verified subfloor ratings, designed custom spatial corridors, and configured quiet self-powered runners to keep power output at absolute zero. They are multi-disciplinary experts.",
                author: "Sarah Welime",
                role: "Director of Facilities",
                org: "Aegis Enterprise Offices",
                tag: "CORPORATE EXEC"
              },
              {
                quote: "Commercial gyms run on non-stop uptime. If our heavy dumbbell towers or custom cable pulley lines sit broken, we lose members instantly. Fitness Solutions maintains a deep pool of immediate replacement parts inside Nairobi ready to ship to our site within hours. Their SLA technical reliability is completely standard-setting.",
                author: "Marcus Aurelius",
                role: "Owner & Lead Practitioner",
                org: "Iron Core Athletic Club",
                tag: "COMMERCIAL OPERATOR"
              }
            ].map((test, idx) => (
              <div key={idx} className="bg-zinc-900/60 border border-zinc-850 rounded-[2.5rem] p-8 md:p-12 space-y-8 text-left flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300">
                <div className="space-y-6">
                  <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[9px] font-mono text-amber-500 font-bold uppercase tracking-widest">
                    {test.tag}
                  </span>
                  
                  <p className="text-zinc-300 text-sm font-light leading-relaxed italic">
                    "{test.quote}"
                  </p>
                </div>

                <div className="pt-6 border-t border-zinc-805 border-zinc-800">
                  <h4 className="text-white text-sm font-bold font-mono">{test.author.toUpperCase()}</h4>
                  <p className="text-zinc-500 text-[11px] font-mono mt-0.5">{`${test.role} • ${test.org}`}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 13: FINAL CTA                             */}
      {/* ================================================= */}
      <section id="consultation-form" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        
        {/* Absolute Backdrop image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1600" 
            alt="Elite luxury wellness temple design" 
            className="w-full h-full object-cover grayscale contrast-110 brightness-[0.2]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950 pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              GET IN TOUCH WITH ADVISORS
            </span>
            
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight">
              Let's Build Something <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                Exceptional Together.
              </span>
            </h2>
            
            <p className="text-zinc-350 text-sm md:text-base font-light leading-relaxed max-w-xl">
              Whether you are mapping a boutique apartment gym, hotel wellness corridor, heavy-traffic commercial studio, school fitness field, or bespoke home gym, our multi-disciplinary engineering coordinators are standing by to execute your vision.
            </p>

            {/* INTEGRITY GUARANTEES */}
            <div className="space-y-3 max-w-lg">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white text-xs font-bold uppercase tracking-wider block font-mono">Guaranteed 24-Hour Callback Coordinates</span>
                  <p className="text-zinc-450 text-zinc-400 text-xs font-light">Your inquiry is logged instantly and routed directly to a senior structural consultant.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white text-xs font-bold uppercase tracking-wider block font-mono">Authenticity Certified Imports Only</span>
                  <p className="text-zinc-450 text-zinc-400 text-xs font-light">Zero generic parts. Complete technical compliance records included with every hardware delivery.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ACTIVE ADVISORY CONTACT PLATFORM */}
          <div className="lg:col-span-5 bg-zinc-900/90 border border-zinc-850 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative">
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">Strategic Project Assessment</h3>
            
            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 text-amber-500" />
                </div>
                <div className="space-y-2">
                  <p className="text-white font-bold text-lg">Assess Logged Successfully</p>
                  <p className="text-zinc-400 text-xs">
                    Hello <span className="text-white font-semibold">{formData.fullName}</span>, your coordinate set has been dispatched to our Karen regional supervisor. We will contact you at <span className="text-white font-semibold">{formData.tel}</span> shortly.
                  </p>
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-zinc-800 text-[10px] font-mono hover:text-white uppercase tracking-widest text-zinc-500 hover:border-zinc-700"
                >
                  Edit Coordinates
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold text-zinc-400 block">Organization / Project Name</label>
                  <input 
                    type="text" 
                    name="org"
                    value={formData.org}
                    onChange={handleInputChange}
                    placeholder="e.g. Serengeti Luxury Lodge"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-white text-xs font-light placeholder:text-zinc-700 focus:outline-none focus:border-amber-500/45"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold text-zinc-400 block">Lead Coordinator Full Name *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. James Mwaniki"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-white text-xs font-light placeholder:text-zinc-700 focus:outline-none focus:border-amber-500/45"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold text-zinc-400 block">Project Category Type</label>
                  <select 
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-zinc-300 text-xs focus:outline-none focus:border-amber-500/45 font-mono"
                  >
                    <option value="Hotel Fitness Space">Hotel Fitness Corridor</option>
                    <option value="Commercial Gym Campus">Commercial Gym Campus</option>
                    <option value="Corporate Wellness Suite">Corporate Wellness Space</option>
                    <option value="Residential Property Development">Residential Property Development</option>
                    <option value="Bespoke Private Home Gym">Bespoke Private Home Gym</option>
                    <option value="Institutional Performance Arena">Institutional Sports Arena</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold text-zinc-400 block">Direct Mobile / Call Signature *</label>
                  <input 
                    type="tel" 
                    name="tel"
                    value={formData.tel}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. +254 700 000 000"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-white text-xs font-light placeholder:text-zinc-700 focus:outline-none focus:border-amber-500/45"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-widest font-bold text-zinc-400 block">Design Constraints / Details</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="e.g. Subfloor vibration targets, expected member volume, custom timber accents requested..."
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-white text-xs font-light placeholder:text-zinc-700 focus:outline-none focus:border-amber-500/45 resize-none"
                  />
                </div>

                <div className="pt-2 space-y-3">
                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-amber-500 hover:bg-white text-zinc-950 font-bold text-xs uppercase tracking-widest transition-colors block"
                  >
                    Submit Project Coordinates
                  </button>
                  <div className="flex items-center justify-center gap-2 text-zinc-500 text-[10px] font-mono">
                    <span>--- OR SELECT DIRECT PORT ---</span>
                  </div>
                  <button 
                    type="button"
                    onClick={handleWhatsAppRoute}
                    className="w-full py-3 rounded-xl border border-zinc-800 hover:border-emerald-500/20 bg-zinc-950 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                    <span>WhatsApp Live Coordinator</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </section>

    </div>
  );
}
