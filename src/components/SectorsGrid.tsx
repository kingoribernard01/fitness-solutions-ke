import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Home, Hotel, Dumbbell, Building, GraduationCap, Briefcase } from "lucide-react";

export default function SectorsGrid() {
  const sectors = [
    {
      id: "home-gyms",
      title: "Home Gyms",
      icon: Home,
      num: "01",
      description: "Bespoke residential sanctuaries tailored to your personal biomechanics and design aesthetic. Uncompromising luxury in your private quarters.",
      cta: "Schedule Private Consultation",
      bgImage: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600",
      imageDirection: "Golden hour light catching modular dumbbells, natural oak wood panels, absolute peace.",
      emotionalGoal: "Inspire absolute luxury, spatial pride, ultimate personalization."
    },
    {
      id: "hotels-resorts",
      title: "Hotels & Resorts",
      icon: Hotel,
      num: "02",
      description: "Five-star guest wellness facilities with high-performance bio-calibrated equipment that commands prestige and high guest satisfaction.",
      cta: "Enhance Guest Experience",
      bgImage: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600",
      imageDirection: "Floor-to-ceiling windows overlooking luxury pool, sleek black leather benches, minimal steel accents.",
      emotionalGoal: "Convey premier hospitality hospitality standards, brand distinction."
    },
    {
      id: "commercial-centres",
      title: "Commercial Fitness",
      icon: Dumbbell,
      num: "03",
      description: "High-capacity commercial spaces built for relentless performance, state-of-the-art diagnostics, and optimized floor traffic layout planning.",
      cta: "Request Commercial Spec Sheet",
      bgImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600",
      imageDirection: "Immaculate architectural perspective of heavy rack stations, LED accent lighting system, high-tech vibe.",
      emotionalGoal: "Demonstrate high mechanical output, structural reliability, membership monetization."
    },
    {
      id: "apartment-developments",
      title: "Apartments & Residential",
      icon: Building,
      num: "04",
      description: "Strategic wellness spaces that attract premium buyers and increase tenancy rates. Compact footprints with heavy-duty structural lifetime.",
      cta: "Consult Developer Package",
      bgImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600",
      imageDirection: "A sophisticated urban rooftop gym showcase corner with a view of a city sky, sleek treadmill deck.",
      emotionalGoal: "Drive valuation upgrade, brand differentiation for real estate developers."
    },
    {
      id: "schools-institutions",
      title: "Schools & Institutions",
      icon: GraduationCap,
      num: "05",
      description: "Ergonomically safe athletic training facilities engineered for safe biomechanical development, recovery, and long-term joint health.",
      cta: "Inquire Institution Rates",
      bgImage: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600",
      imageDirection: "Vast basketball court margins transitioning into an open-plan physical development area, uniform natural ambient values.",
      emotionalGoal: "Focus on duty of care, safety, peak athletic conditioning."
    },
    {
      id: "corporate-wellness",
      title: "Corporate Wellness",
      icon: Briefcase,
      num: "06",
      description: "Refined wellness stations engineered to optimize physical restoration, cognitive stamina, stress release, and corporate cohesion.",
      cta: "Discuss Workspace Strategy",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600",
      imageDirection: "Clean ergonomic stretching spaces integrated with plants, premium neutral carpeting, and smart equipment monitors.",
      emotionalGoal: "Inspire modern health, talent acquisition, dynamic wellness culture."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="sectors" className="relative bg-zinc-950 text-white py-24 md:py-32 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Header Section */}
        <div className="max-w-3xl mb-16 md:mb-24 space-y-4 text-left">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
            VERTICAL SECTOR SUITE
          </span>
          <div className="h-px bg-zinc-800 w-16" />
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
            Tailored physical systems. <br />
            <span className="font-semibold text-zinc-100">Engineered for your exact context.</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-xl">
            We operate across six specialized sectors, with dedicated engineering teams custom-assigned to handle mechanical safety, acoustics, layout, and heavy-use maintenance.
          </p>
        </div>

        {/* Sectors Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <motion.div
                key={sector.id}
                variants={cardVariants}
                className="group relative h-[480px] rounded-3xl overflow-hidden border border-zinc-900 bg-zinc-950 flex flex-col justify-between p-8 transition-colors duration-500 hover:border-amber-500/30"
              >
                {/* Background Image Layer */}
                <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700">
                  <img 
                    src={sector.bgImage} 
                    alt={sector.title}
                    className="w-full h-full object-cover grayscale contrast-125 scale-105 group-hover:scale-100 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
                </div>

                {/* Top card bar */}
                <div className="relative z-10 flex justify-between items-start">
                  <div className="p-3 bg-zinc-900/90 backdrop-blur-md rounded-2xl border border-zinc-800 text-amber-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500">
                    SCTR / {sector.num}
                  </span>
                </div>

                {/* Content Area */}
                <div className="relative z-10 space-y-4 text-left">
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed group-hover:text-zinc-300 transition-colors">
                    {sector.description}
                  </p>
                  
                  <div className="h-px bg-zinc-900 group-hover:bg-amber-500/20 transition-colors w-full" />
                  
                  <a 
                    href="#/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-500 group-hover:text-white uppercase transition-all"
                  >
                    <span>{sector.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
