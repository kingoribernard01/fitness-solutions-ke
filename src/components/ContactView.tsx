import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Building, 
  Home, 
  GraduationCap, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Wrench, 
  Send, 
  Users, 
  Briefcase, 
  Compass,
  Map,
  Activity,
  ThumbsUp,
  HelpCircle,
  ExternalLink
} from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function ContactView({ onViewHome }: { onViewHome: () => void }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeProjectType, setActiveProjectType] = useState<number>(0);
  
  // Interactive consultation form state
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phoneNumber: "",
    emailAddress: "",
    location: "",
    projectType: "Hotel Fitness Centre",
    budgetRange: "Premium ($15,000 - $50,000)",
    message: ""
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = "Your esteemed name is required.";
    if (!formData.phoneNumber.trim()) errors.phoneNumber = "A line of communication (phone) is required.";
    if (!formData.emailAddress.trim()) {
      errors.emailAddress = "Email coordinate is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.emailAddress)) {
      errors.emailAddress = "Please enter a valid business email.";
    }
    if (!formData.location.trim()) errors.location = "Geographical location is required.";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setFormSubmitted(true);
      window.scrollTo({ top: document.getElementById("consultation-form")?.offsetTop, behavior: "smooth" });
    }
  };

  const handleWhatsAppClick = () => {
    const defaultText = `Hello Fitness Solutions Kenya team, I would like to consult on an upcoming fitness project: ${formData.projectType || "General Consultation"}.`;
    window.open(`https://wa.me/254701165550?text=${encodeURIComponent(defaultText)}`, "_blank");
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:projects@fitnesssolutionskenya.com?subject=Fitness Facility Consultation Request&body=Name: ${formData.fullName || "Prospective Client"}%0D%0AProject Type: ${formData.projectType}%0D%0ABudget Range: ${formData.budgetRange}%0D%0ALocation: ${formData.location}%0D%0ANotes: ${formData.message}`;
  };

  const projectTypesData = [
    {
      title: "Home Gyms",
      icon: Home,
      desc: "Bespoke personal athletic suites configured for family longevity and private optimization. We translate raw rooms into premium motion environments.",
      benefits: [
        "Quiet drive low-db sound dampening",
        "Biomechanical trajectory matching",
        "Custom leather and frame finishes"
      ],
      ctaText: "Draft Home Gym Plans",
      image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "Commercial Gyms",
      icon: Activity,
      desc: "Heavy duty, high-traffic athletic complexes built to maximize customer retention and spatial monetization.",
      benefits: [
        "Uncompromising durability ratings",
        "Zoned walkway structural safety flow",
        "Complete dynamic biomechanical selectors"
      ],
      ctaText: "Request Feasibility Layout",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "Hotels & Resorts",
      icon: Building,
      desc: "Exceptional luxury wellness spaces designed to elevate the guest hospitality experience to international gold standards.",
      benefits: [
        "Cardio machinery with premium digital integrations",
        "Eco-friendly green generator self-charging lines",
        "Preventative rapid response SLA coverage"
      ],
      ctaText: "Consult Hospitality Specialists",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "Apartments & Real Estate",
      icon: Users,
      desc: "Value-multiplying fitness spaces built for compound asset valuation and prestigious community attraction.",
      benefits: [
        "Optimized space-to-user layout formats",
        "High-density commercial-grade multi-gigs",
        "Anti-vibration acoustic floor engineering"
      ],
      ctaText: "Request Developer Blueprint",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "Schools & Universities",
      icon: GraduationCap,
      desc: "Student athletic and conditioning spaces constructed to promote structural safety and high biomechanical alignment.",
      benefits: [
        "Anti-impact mechanical weight shroud guards",
        "Group training customizable visual rig configurations",
        "Long-term structural lifetime frame guarantees"
      ],
      ctaText: "Download Institutional Catalog",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "Corporate Wellness Centres",
      icon: Briefcase,
      desc: "Forward-thinking mental and physical recovery zones designed to elevate employee vitality and peak team productivity.",
      benefits: [
        "Ergonomic low-barrier training machinery",
        "Recovery and physical massage zone options",
        "Smart user check-in system configurations"
      ],
      ctaText: "Request Corporate Wellness Proposal",
      image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  const faqItems: FAQItem[] = [
    {
      question: "What types of gym equipment do you sell?",
      answer: "We offer a full range of commercial and elite home gym equipment, including smart treadmill runners, ellipticals, stationary studio bikes, water and air rowers, biomechanical selectorized weight machines, precision-milled free weights, heavy-duty modular rigs, custom benches, functional training platforms, and multi-angle cable systems."
    },
    {
      question: "Do you sell both new and refurbished equipment?",
      answer: "Yes, we cater to varying development scale layouts. We offer brand-new tier-one equipment and factory-certified refurbished options. Each refurbished unit undergoes exhaustive mechanical and telemetry stress-testing, and comes backed by an institutional warranty to ensure long-term peace of mind."
    },
    {
      question: "Do you offer assembly and installation?",
      answer: "Absolutely. We do not outsource assembly to casual third-party workers. Our full-time, factory-certified local technician team provides meticulous layout setup, precise hardware torque calibration, cable tensioning, and dynamic safety orientation for you and your staff."
    },
    {
      question: "What warranties do you offer?",
      answer: "Most of our new products feature lifetime main structural frames, alongside multiple years for motors, electronic components, and wear parts under manufacturer guarantees. Refurbished assemblies carry our strict regional dealer warranty, with flexible extended service SLA packages available."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes. While we primarily serve the East African region (Kenya, Uganda, Tanzania, Rwanda), we routinely dispatch freight orders to selected international destinations. We handle customs clearances, duties, taxes, and optimized marine or air logistics pipelines."
    },
    {
      question: "How long does shipping and delivery take?",
      answer: "Typical transit and commissioning for in-stock regional warehouse items take 3 to 7 business days. Custom-manufactured international configurations, bespoke frame finishes, or complex commercial layouts requiring maritime freight take between 8 to 12 weeks of structured end-to-end management."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We maintain transparent institutional lines. We accept major credit cards, secured electronic bank transfers (RTGS), mobile payment systems (M-Pesa), bank drafts, and tailored financing options for registered corporate entities and institutions."
    },
    {
      question: "Do you offer financing or leasing?",
      answer: "Yes. We offer flexible corporate financing and structured equipment leasing arrangements specifically designed for premier hotel developments, commercial gym start-ups, and corporate wellness platforms to balance your capital expenditures."
    },
    {
      question: "Can I get a quote for bulk or commercial purchases?",
      answer: "Absolutely. We specialize in complete, comprehensive turnkey facility fit-outs. Contact our corporate advisory team to obtain a fully itemized blueprint proposal with tiered institutional volume pricing, complete weight logs, and spatial mapping."
    },
    {
      question: "What is your return policy?",
      answer: "Our goal is absolute satisfaction with your space. Most standard unused items in original protective packaging can be returned within our structured framework. Please note that custom-configured orders, specialized branding prints, and custom leather upholstery cannot be returned once production is authorized."
    },
    {
      question: "Do you offer price matching?",
      answer: "Yes. We maintain competitive sourcing channels. We price-match qualifying authorized local dealer competitors on identical, authentic factory stock products, provided authentic quotes and equivalent warranty terms are presented."
    },
    {
      question: "Can you customize or configure equipment for my gym?",
      answer: "Yes. We offer tailored customization suites. This includes customized frame colors (such as matte carbon, satin aluminum, or pure black), custom premium leather upholstery stitches, corporate branding applications, and bespoke structural footprint lengths."
    },
    {
      question: "Do you provide maintenance and service plans?",
      answer: "Yes, our commitment begins at installation. We offer customized Preventive Maintenance SLAs featuring scheduled monthly technician check-ups, diagnostic calibrations, moving part lubrications, and direct access to East Africa's largest reserve of genuine manufacturer spares."
    },
    {
      question: "Are there safety and compliance certifications for your equipment?",
      answer: "Yes. Every line we represent conforms to rigorous international standards (including ISO 9001, CE, TÜV, and EN957 biomechanical parameters). We supply full compliance certification directories upon commercial request."
    },
    {
      question: "Do you have recommended space planning or gym design services?",
      answer: "Spatial optimization is our signature capability. We offer professional 3D CAD modeling, 2D floor plans, electrical routing blueprints, and acoustic isolation assessments to define a cohesive, elite athletic environment before a single brick is laid."
    }
  ];

  const testifiers = [
    {
      name: "Marcus K. Gicheru",
      role: "Operations Director, High-End Nairobi Resort Group",
      quote: "We required a flawless, international-standard fitness club overlooking our gardens. Fitness Solutions did not try to sell us generic equipment bundles. They redrafted our CAD, solved our soundproofing issues, and installed absolute masterpiece lines. Our guests routinely praise the fitness experience as being superior to elite clubs in Europe.",
      meta: "TESTIMONY STATUS // VERIFIED HOTEL PROJECT"
    },
    {
      name: "Eng. Sophia Alusa",
      role: "Lead Architect & Property Developer, Prime Capital Properties",
      quote: "Partnering with Fitness Solutions during the blueprint phase saved us millions in structural corrections. They predicted dynamic floor vibration issues on our sixth floors and provided precision acoustic buffers. Their technician team is incredibly organized, highly professional, and behaves like our absolute peers.",
      meta: "TESTIMONY STATUS // VERIFIED COMMERCIAL BUILDING"
    },
    {
      name: "Bernard Kibor",
      role: "Founder, Peak Performance Arenas Kenya",
      quote: "In high-traffic commercial gym environments, hardware downtime means immediate revenue loss. The preventative SLA agreement we signed with Fitness Solutions has kept our member retention levels exceptionally high. If a cable requires tensioning, their dispatcher is physically on our floor within hours. Exceptional trust.",
      meta: "TESTIMONY STATUS // VERIFIED RETAIL GYM"
    }
  ];

  return (
    <div className="bg-zinc-950 text-white min-h-screen overflow-hidden font-sans antialiased text-left selection:bg-amber-500 selection:text-zinc-950">
      
      {/* ================================================= */}
      {/* SECTION 1: PAGE HERO                              */}
      {/* ================================================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-32 px-6 md:px-12 overflow-hidden border-b border-zinc-900">
        
        {/* Rich Background Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&q=80&w=1600" 
            alt="Client Meeting Luxury Design Session" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-[0.2]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 20%, rgba(9,9,11,0.95) 100%) pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-12 space-y-8 max-w-4xl">
            <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block font-mono">
              ESTABLISHED 2011 // THE PARTNERSHIP CONDUIT
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight">
              Contact <span className="font-semibold text-amber-500">Fitness Equipment Kenya</span> — Premier <br />
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
                Gym Equipment Suppliers in Nairobi.
              </span>
            </h1>
            
            <p className="text-zinc-400 text-sm md:text-lg font-light leading-relaxed max-w-2xl">
              Get in touch with Nairobi's premier gym equipment suppliers. Whether you are planning a premium home gym, hotel fitness center, corporate wellness suite, school facilities, or commercial project, we are ready to assist.
            </p>

            {/* TRUST INDICATORS ROW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-900/80 max-w-3xl">
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Professional Guidance</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Nationwide Coverage</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Technical Support</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Check className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Installation Expertise</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#consultation-form"
                className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 font-sans"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button 
                onClick={handleWhatsAppClick}
                className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold uppercase tracking-widest transition-all text-center"
              >
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* ================================================= */}
      {/* SECTION 2: HOW CAN WE HELP?                       */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                COGNITIVE ALIGNMENT
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Tell Us About Your Project. <br />
                <span className="font-semibold text-zinc-100">Every Detail Matters.</span>
              </h2>
              <div className="h-px bg-amber-500/50 w-16" />
              
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Before we quote or manufacture single items, our advisory board aligns completely with your physical structure's unique environmental DNA. We systematically isolate the five most critical variables of your future space:
              </p>

              {/* THE ALIGNMENT PATHWAY GRID */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                {[
                  { term: "Goals", label: "01 Athletic Direction" },
                  { term: "Users", label: "02 Dynamic Capacity" },
                  { term: "Space", label: "03 CAD Boundary Limits" },
                  { term: "Budget", label: "04 Precision Economics" },
                  { term: "Timeline", label: "05 Shipping Orchestration" },
                  { term: "Sourcing", label: "06 Bio-Mechanical Care" }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-zinc-900/50 border border-zinc-855 rounded-2xl flex flex-col justify-between">
                    <span className="text-amber-500 font-mono text-[10px] font-bold block">{item.label}</span>
                    <span className="text-white font-semibold text-sm mt-1">{item.term}</span>
                  </div>
                ))}
              </div>

              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                We design custom biomechanical solutions rather than forcing catalog equipment bundles. The result is total integration, higher safety, and zero wasted corporate investment.
              </p>

              <div className="pt-4 flex items-center gap-6">
                <a 
                  href="#consultation-form"
                  className="text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Begin Planning Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[420px] rounded-[2.5rem] overflow-hidden border border-zinc-900 shadow-2xl bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800" 
                alt="Consultant planning layout specifications" 
                className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 p-4 bg-zinc-950/95 border border-zinc-905 rounded-2xl text-[9px] font-mono text-zinc-400">
                PLANNING ROOM // DESIGN STUDIO NAIROBI
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 3: CONTACT OPTIONS                        */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                COMMUNICATION DIRECTORIES
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Choose Your Preferred Way To Reach Us
              </h2>
            </div>
          </div>

          {/* CHANNELS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
            
            {/* CALL OPTION */}
            <div className="bg-zinc-900/60 border border-zinc-855 rounded-[2rem] p-8 md:p-10 space-y-6 flex flex-col justify-between group hover:border-amber-500/20 transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                  <Phone className="w-5 h-5 animate-pulse" />
                </div>
                <h3 className="text-2xl font-light text-white tracking-tight">Call Direct</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">
                  Speak directly with a senior fitness engineering advisor for immediate coordination, site feasibility feedback, and scheduling.
                </p>
              </div>
              <div className="pt-6 border-t border-zinc-805 space-y-4 font-mono text-sm">
                <div className="flex justify-between items-center text-zinc-300">
                  <span>Line 1:</span>
                  <a href="tel:+254701165550" className="text-white hover:text-amber-500 font-bold">+254 701 165 550</a>
                </div>
                <div className="flex justify-between items-center text-zinc-300 pb-1">
                  <span>Line 2:</span>
                  <a href="tel:+254721638968" className="text-white hover:text-amber-500 font-bold">+254 721 638 968</a>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a 
                    href="tel:+254701165550"
                    className="py-3.5 rounded-xl bg-zinc-950 hover:bg-white text-zinc-400 hover:text-zinc-950 text-[10px] font-bold uppercase tracking-widest text-center transition-all block"
                  >
                    Call Line 1
                  </a>
                  <a 
                    href="tel:+254721638968"
                    className="py-3.5 rounded-xl bg-zinc-950 hover:bg-white text-zinc-400 hover:text-zinc-950 text-[10px] font-bold uppercase tracking-widest text-center transition-all block"
                  >
                    Call Line 2
                  </a>
                </div>
              </div>
            </div>

            {/* WHATSAPP OPTION */}
            <div className="bg-zinc-900/60 border border-zinc-855 rounded-[2rem] p-8 md:p-10 space-y-6 flex flex-col justify-between group hover:border-amber-500/20 transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-light text-white tracking-tight">WhatsApp Chat</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">
                  Get rapid feedback, send space photographs, and receive micro equipment specifications directly inside your secure chat client.
                </p>
              </div>
              <div className="pt-6 border-t border-zinc-805 space-y-4">
                <span className="text-white text-lg font-mono font-bold block">Online 24 / 7 Response</span>
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full py-4 rounded-xl bg-amber-500 text-zinc-950 hover:bg-white text-xs font-bold uppercase tracking-widest text-center transition-all block"
                >
                  Chat On WhatsApp
                </button>
              </div>
            </div>

            {/* EMAIL OPTION */}
            <div className="bg-zinc-900/60 border border-zinc-855 rounded-[2rem] p-8 md:p-10 space-y-6 flex flex-col justify-between group hover:border-amber-500/20 transition-all duration-300">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-light text-white tracking-tight">Structured Email</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">
                  Submit comprehensive architectural plans or developer briefs directly to our administrative dispatch engine.
                </p>
              </div>
              <div className="pt-6 border-t border-zinc-805 space-y-4">
                <span className="text-white text-lg font-mono font-bold block break-all">projects@fitnesssolutions.co.ke</span>
                <button 
                  onClick={handleEmailClick}
                  className="w-full py-4 rounded-xl bg-zinc-950 hover:bg-white text-zinc-400 hover:text-zinc-950 text-xs font-bold uppercase tracking-widest text-center transition-all block"
                >
                  Send Email
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 4: CONSULTATION FORM                      */}
      {/* ================================================= */}
      <section id="consultation-form" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                MASTER SYSTEM TRIGGER
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Initiate Project Intake
              </h2>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Take three minutes to fill out our technical project alignment card. An executive fitness planner will review your parameters and respond inside 2 hours.
              </p>

              {/* LIVE COUNTER DECK OR PROCESS PANE */}
              <div className="p-6 bg-zinc-900/60 border border-zinc-850 rounded-3xl space-y-4">
                <span className="text-[10px] font-mono text-amber-500 font-extrabold uppercase">DUE PROCESS GUARANTEE</span>
                <div className="space-y-2 text-xs font-light text-zinc-400">
                  <p className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>No marketing loops or unsolicited lists</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Strict 1-to-1 advisor assigned</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Direct access to physical design center</span>
                  </p>
                </div>
              </div>
            </div>

            {/* INTERACTIVE FORM PLATFORM COMPONENT */}
            <div className="lg:col-span-8 bg-zinc-900/30 border border-zinc-855 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="consultation-form-active"
                    onSubmit={handleSubmit}
                    className="space-y-8"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Full Name *
                        </label>
                        <input 
                          type="text" 
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Bernard King'ori"
                          className={`w-full py-4 px-4 bg-zinc-950 border rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light placeholder-zinc-700 transition-colors ${
                            formErrors.fullName ? "border-red-500/40" : "border-zinc-800"
                          }`}
                        />
                        {formErrors.fullName && (
                          <p className="text-[10px] font-mono text-red-500">{formErrors.fullName}</p>
                        )}
                      </div>

                      {/* Company name input */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Company Name (If Institutional)
                        </label>
                        <input 
                          type="text" 
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          placeholder="e.g. Serena Hotels / Prime Towers"
                          className="w-full py-4 px-4 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light placeholder-zinc-700 transition-colors"
                        />
                      </div>

                      {/* Phone number input */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Phone Number *
                        </label>
                        <input 
                          type="tel" 
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleInputChange}
                          placeholder="e.g. +254 700 000 000"
                          className={`w-full py-4 px-4 bg-zinc-950 border rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light placeholder-zinc-700 transition-colors ${
                            formErrors.phoneNumber ? "border-red-500/40" : "border-zinc-800"
                          }`}
                        />
                        {formErrors.phoneNumber && (
                          <p className="text-[10px] font-mono text-red-500">{formErrors.phoneNumber}</p>
                        )}
                      </div>

                      {/* Email address input */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Email Address *
                        </label>
                        <input 
                          type="email" 
                          name="emailAddress"
                          value={formData.emailAddress}
                          onChange={handleInputChange}
                          placeholder="e.g. corporate@domain.co.ke"
                          className={`w-full py-4 px-4 bg-zinc-950 border rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light placeholder-zinc-700 transition-colors ${
                            formErrors.emailAddress ? "border-red-500/40" : "border-zinc-800"
                          }`}
                        />
                        {formErrors.emailAddress && (
                          <p className="text-[10px] font-mono text-red-500">{formErrors.emailAddress}</p>
                        )}
                      </div>

                      {/* Project location */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Project Location *
                        </label>
                        <input 
                          type="text" 
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          placeholder="e.g. Karen, Nairobi / Nyali, Mombasa"
                          className={`w-full py-4 px-4 bg-zinc-950 border rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light placeholder-zinc-700 transition-colors ${
                            formErrors.location ? "border-red-500/40" : "border-zinc-800"
                          }`}
                        />
                        {formErrors.location && (
                          <p className="text-[10px] font-mono text-red-500">{formErrors.location}</p>
                        )}
                      </div>

                      {/* Dropdown Options for Project Type */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Project Type
                        </label>
                        <select 
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="w-full py-4 px-4 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light transition-colors cursor-pointer"
                        >
                          <option value="Home Gym">Home Gym Suite</option>
                          <option value="Hotel Fitness Centre">Hotel & Resort Facility</option>
                          <option value="Apartment Gym">Apartment / Real Estate Gym</option>
                          <option value="Commercial Gym">Commercial Fitness Center</option>
                          <option value="School Facility">School & University Gym</option>
                          <option value="Corporate Wellness Centre">Corporate Wellness Hub</option>
                          <option value="Equipment Purchase">Direct Equipment Sourcing</option>
                          <option value="Other">Other Bespoke Space Planning</option>
                        </select>
                      </div>

                      {/* Budget Range dropdown option */}
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Estimated Budget Framework
                        </label>
                        <select 
                          name="budgetRange"
                          value={formData.budgetRange}
                          onChange={handleInputChange}
                          className="w-full py-4 px-4 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light transition-colors cursor-pointer"
                        >
                          <option value="Essential ($5,000 - $15,000)">Essential Setup (Ksh 650,000 - 2,000,000)</option>
                          <option value="Premium ($15,000 - $50,000)">Bespoke Premium Layout (Ksh 2,000,000 - 6,550,000)</option>
                          <option value="Elite Sovereign ($50,000+)">Elite Institutional Complex (Ksh 6,550,000+)</option>
                          <option value="Not Determined Yet">To be custom-mapped after advisory call</option>
                        </select>
                      </div>

                      {/* message input */}
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-bold">
                          Key Objectives, Space Size, or Constraints
                        </label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          placeholder="Please list any specific constraints, dimensions, or structural layout requirements you would like our biomechanics and architecture team to review..."
                          className="w-full py-4 px-4 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-amber-500/40 text-white font-light placeholder-zinc-700 transition-colors resize-none"
                        />
                      </div>

                    </div>

                    <div className="pt-4">
                      <button 
                        type="submit"
                        className="w-full py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-extrabold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span>Initiate Professional Consultation</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="consultation-form-success"
                    className="py-12 text-center space-y-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-500">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-2 max-w-xl mx-auto">
                      <h3 className="text-3xl font-light text-white tracking-tight">Covenant Initiated</h3>
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        Thank you for detailing your project. Your advisor has been allocated.
                      </p>
                      <p className="text-zinc-400 text-xs leading-relaxed">
                        A registered Fitness Solutions workspace planner will reach out to you within 2 business hours via <span className="text-white font-mono font-bold">{formData.phoneNumber}</span> or business email <span className="text-white font-mono font-bold">{formData.emailAddress}</span>.
                      </p>
                    </div>

                    <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
                      <button 
                        onClick={handleWhatsAppClick}
                        className="px-6 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Accelerate via WhatsApp</span>
                      </button>
                      <button 
                        onClick={() => setFormSubmitted(false)}
                        className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
                      >
                        Modify Form Parameters
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 5: PROJECT TYPES                          */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                ARCHITECTURAL SPECTRUMS
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Projects We Support
              </h2>
            </div>
          </div>

          {/* PROJECT TYPES SELECTOR / INTERACTIVE ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6">
            
            {/* Left Button Rail */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {projectTypesData.map((project, idx) => {
                const IconComponent = project.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveProjectType(idx)}
                    className={`flex items-center gap-4 p-5 rounded-2xl border text-left transition-all ${
                      activeProjectType === idx
                        ? "bg-amber-500/10 border-amber-500/35 text-amber-500 font-bold"
                        : "bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:text-zinc-300"
                    }`}
                  >
                    <IconComponent className="w-5 h-5 shrink-0" />
                    <span className="text-xs uppercase tracking-widest font-mono font-extrabold">{project.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Detailed Visual Panel */}
            <div className="lg:col-span-8 bg-zinc-900/45 border border-zinc-855 rounded-[2.5rem] p-8 md:p-12 space-y-8">
              
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-amber-500 font-bold tracking-widest uppercase">
                  {`TARGET ARCHITECTURAL NICHE // 0${activeProjectType + 1}`}
                </span>
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-tight">
                  {projectTypesData[activeProjectType].title}
                </h3>
                <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed">
                  {projectTypesData[activeProjectType].desc}
                </p>
              </div>

              {/* BENEFITS LIST */}
              <div className="space-y-3">
                <span className="text-[11px] font-mono text-zinc-400 uppercase font-bold tracking-wider block">KEY LAYOUT CONSIDERATIONS:</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {projectTypesData[activeProjectType].benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-3 p-3 bg-zinc-950 border border-zinc-850 rounded-xl">
                      <Check className="w-4 h-4 text-amber-500 shrink-0" />
                      <span className="text-zinc-300 text-xs font-light">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAS ROUTE TO FORM */}
              <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="text-left font-mono text-[9px] text-zinc-500">
                  <span>SLA BACKED // SECURED SHIPMENT READY</span>
                </div>
                <a 
                  href="#consultation-form"
                  onClick={() => {
                    const mappedText = projectTypesData[activeProjectType].title;
                    setFormData(prev => ({ ...prev, projectType: mappedText }));
                  }}
                  className="px-6 py-3 rounded-full bg-amber-500 text-zinc-950 text-xs font-extrabold uppercase tracking-widest transition-transform hover:scale-[1.02] text-center"
                >
                  {projectTypesData[activeProjectType].ctaText}
                </a>
              </div>

              {/* THEMATIC IMAGE DIRECTION PANE */}
              <div className="h-[250px] rounded-3xl overflow-hidden border border-zinc-800 relative bg-zinc-950 group">
                <img 
                  src={(projectTypesData[activeProjectType] as any).image} 
                  alt={projectTypesData[activeProjectType].title}
                  className="w-full h-full object-cover grayscale contrast-115 brightness-50 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Specifications HUD */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent flex flex-col justify-end p-6 text-left">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-extrabold text-amber-500 tracking-[0.2em] uppercase block">
                      ARCHITECTURAL VISION // ACTIVE
                    </span>
                    <h4 className="text-sm font-semibold text-white">
                      {projectTypesData[activeProjectType].title}
                    </h4>
                    <p className="text-[10px] text-zinc-400 font-light leading-relaxed max-w-xl">
                      {projectTypesData[activeProjectType].desc}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 6: WHY WORK WITH US                       */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                SOVEREIGN STANDARDS
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Why Clients Trust <br />
                <span className="font-semibold text-zinc-150">Fitness Solutions</span>
              </h2>
              <div className="h-px bg-zinc-800 w-16" />
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Elite property developers, resort chains, and school boards cannot gamble on amateur equipment suppliers. We build institutional trust through clinical technical executions.
              </p>
            </div>

            {/* TRUST PILLARS */}
            <div className="lg:col-span-8 space-y-4">
              {[
                {
                  title: "Experienced Industry Professionals",
                  desc: "We operate with a highly certified team of mechanical engineers and functional layout designers. We analyze real space tolerances, air recycling volumes, and subfloor strength metrics."
                },
                {
                  title: "Commercial Grade Equipment",
                  desc: "All hardware is sourced from double-cured electrostatic powder coater lines. We back our frames with absolute commercial lifetime guarantees, designed for heavy institutional usage."
                },
                {
                  title: "Professional Installation team",
                  desc: "We perform 100% in-house calibration. Every cable is double-tension checked, every frame bolted to floor thresholds, and every structural sound isolator tested to assure safe performance."
                },
                {
                  title: "Technical Expertise & Advice",
                  desc: "Whether calculating biomechanical motion curves or spatial routing density, we provide deep, unvarnished guidance calculated to save layout space and material expenses."
                },
                {
                  title: "Maintenance Support SLAs",
                  desc: "Our preventive support schedules prevent premature wear. We warehouse Kenya's largest spare part buffer, guaranteeing 24-48hr technician site-visits across East Africa."
                },
                {
                  title: "Nationwide Coverage Dispatch",
                  desc: "Your project receives protective transport dispatch logistics all the way from port clearance directly to your regional facility door in Nairobi, Nakuru, Eldoret, or Mombasa."
                },
                {
                  title: "Customized Space Recommendations",
                  desc: "No forced bundles. We curate only the specific biomechanical cables, free weights, cardiocycle lines, and rubber densities that serve your targeted physical outcomes."
                }
              ].map((pillar, idx) => (
                <div key={idx} className="p-8 bg-zinc-900/40 border border-zinc-855 rounded-3xl hover:border-amber-500/10 transition-all duration-300 text-left space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-amber-500 font-mono text-xs font-bold">{`[PILLAR 0${idx + 1}]`}</span>
                    <h3 className="text-lg font-bold text-white uppercase">{pillar.title}</h3>
                  </div>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed pl-0 md:pl-20">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 7: OFFICE LOCATION                        */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                PHYSICAL HQ COORDINATES
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Visit Or Contact Us
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            
            {/* Address Details Container */}
            <div className="lg:col-span-5 bg-zinc-900/60 border border-zinc-855 rounded-[2.5rem] p-8 md:p-10 space-y-8 flex flex-col justify-between">
              
              <div className="space-y-8">
                
                {/* Physical Location */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Physical Address</h4>
                    <p className="text-zinc-300 text-sm leading-relaxed font-light">
                      Fitness Solutions Design House <br />
                      Suite 12B, Ground Floor, Rhapta Heights, <br />
                      Rhapta Road, Westlands, Nairobi, Kenya
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Direct Advisory Lines</h4>
                    <p className="text-zinc-300 text-sm leading-relaxed font-light">
                      Office: +254 (0) 700 000 000 <br />
                      Mobile Dispatch: +254 (0) 722 111 222
                    </p>
                  </div>
                </div>

                {/* business hours */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Advisory Office Hours</h4>
                    <p className="text-zinc-300 text-sm leading-relaxed font-light">
                      Monday — Friday: 8:00 AM — 5:30 PM <br />
                      Saturday: 9:00 AM — 3:00 PM <br />
                      Sunday & Public Holidays: By appointment only
                    </p>
                  </div>
                </div>

              </div>

              <div className="pt-6 border-t border-zinc-800">
                <a 
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors"
                >
                  <span>Launch External Map Nav</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

            {/* Google Map mock/interactive high contrast representation */}
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-855 rounded-[2.5rem] overflow-hidden relative min-h-[380px] flex flex-col justify-between">
              
              {/* Minimal Dark Vector Map Backdrop representation directly inside code */}
              <div className="absolute inset-0 z-0 bg-zinc-950 opacity-40 mix-blend-luminosity">
                <div className="absolute inset-x-0 top-1/4 h-0.5 bg-zinc-900/60 rotate-12" />
                <div className="absolute inset-x-0 top-1/2 h-0.5 bg-zinc-900/60 -rotate-6" />
                <div className="absolute inset-y-0 left-1/3 w-0.5 bg-zinc-900/60" />
                <div className="absolute inset-y-0 left-2/3 w-0.5 bg-zinc-900/60" />
                {/* Visual Nairobi Westlands pin */}
                <div className="absolute top-[48%] left-[45%] flex flex-col items-center">
                  <span className="w-3 h-3 rounded-full bg-amber-500 animate-ping absolute" />
                  <span className="w-3 h-3 rounded-full bg-amber-500 relative border-2 border-zinc-950" />
                  <span className="mt-2 px-3 py-1 bg-zinc-900 border border-amber-500/20 text-[9px] font-mono text-amber-500 uppercase rounded-md tracking-wider whitespace-nowrap font-bold">
                    RHAPTA HEIGHTS // DESIGN HOUSE
                  </span>
                </div>
              </div>

              <div className="relative z-10 p-8 space-y-4 text-left">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">HQ DIRECTIONS ASSISTANCE</span>
                <h4 className="text-xl font-light text-white tracking-tight">Locating Rhapta Heights, Westlands</h4>
                <p className="text-zinc-400 text-xs font-light leading-relaxed max-w-lg">
                  Rhapta Heights is located in Westlands along Rhapta Road, approximately 500 meters past the Rhapta Square shopping block. Our ground-floor physical showroom and material specification deck offers secure customer parking, complete security checks, and is highly accessible.
                </p>
              </div>

              {/* Lower interactive element */}
              <div className="relative z-10 p-6 bg-gradient-to-t from-zinc-950 to-transparent flex flex-wrap gap-4 items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400">Nairobi Westlands GPS Coords: -1.2612, 36.7972</span>
                <span className="px-5 py-2.5 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 text-[10px] font-mono font-bold uppercase">
                  ✓ SECURED PARKING INCLUDED
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 8: FREQUENTLY ASKED QUESTIONS            */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                THE MASTER CLAUSES
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Frequently Asked Questions
              </h2>
            </div>
          </div>

          {/* Collapsible Accordion Grid */}
          <div className="max-w-4xl mx-auto space-y-4 pt-6">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  "mainEntity": faqItems.map((faq) => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": faq.answer,
                    },
                  })),
                }),
              }}
            />
            {faqItems.map((faq, idx) => {
              const isCurrentlyOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="border border-zinc-855 rounded-2xl bg-zinc-900/35 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isCurrentlyOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-sans focus:outline-none"
                  >
                    <span className="text-sm md:text-base font-semibold text-white uppercase tracking-wide">
                      {faq.question}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center text-amber-500 shrink-0">
                      {isCurrentlyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isCurrentlyOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-6 pt-0 text-zinc-400 text-xs md:text-sm leading-relaxed font-light border-t border-zinc-900/60 max-w-3xl">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 9: CLIENT TESTIMONIALS                    */}
      {/* ================================================= */}
      <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left space-y-16">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-zinc-900">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block font-mono">
                VERIFIED FIELD ACCLAIM
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
                Peer Perspectives
              </h2>
            </div>
          </div>

          {/* Testimonial Cards Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
            {testifiers.map((testimonial, idx) => (
              <div 
                key={idx} 
                className="bg-zinc-900/40 border border-zinc-855 rounded-[2rem] p-8 space-y-8 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300"
              >
                <div className="space-y-6">
                  {/* Testimonial Mark */}
                  <span className="text-xs font-mono font-bold text-amber-500 block">
                    {testimonial.meta}
                  </span>
                  
                  <blockquote className="text-zinc-300 text-sm leading-relaxed font-light italic">
                    "{testimonial.quote}"
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-zinc-805">
                  <h4 className="text-white text-sm font-bold uppercase tracking-wider">{testimonial.name}</h4>
                  <p className="text-zinc-500 text-xs font-medium mt-1 uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 10: FINAL CTA                             */}
      {/* ================================================= */}
      <section className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-zinc-900">
        
        {/* Absolute High Dynamic Range Landscape Backdrop */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1600" 
            alt="Absolute Sovereign Fitness Escape Sunset" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-[0.1]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/20" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-10">
          
          <span className="text-xs uppercase tracking-[0.4em] font-extrabold text-amber-500 block font-mono">
            COVENANT FINALE // LAUNCH TODAY
          </span>
          
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight">
            Ready To Start Your <br />
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-white">
              Fitness Project?
            </span>
          </h2>

          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Speak with our senior design team today. Let us compile detailed, biomechanically customized plan layout and transparent equipment quotation drafts tailored entirely to your goals, space, users, and budget envelope.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <a 
              href="#consultation-form"
              className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button 
              onClick={handleWhatsAppClick}
              className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
            >
              WhatsApp Us
            </button>
            <a 
              href="tel:+254701165550"
              className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
            >
              Call Us
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
