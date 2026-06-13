import React, { useState } from "react";
import { DraftingCompass, Gem, ShieldAlert, Settings, ArrowRight } from "lucide-react";

interface ServiceStep {
  number: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  details: string[];
  unsplashImage: string;
}

export default function Services() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const steps: ServiceStep[] = [
    {
      number: "01",
      title: "Volumetric Spatial & 3D CAD Design",
      icon: DraftingCompass,
      description: "Our in-house visualization atelier transforms simple physical environments into structured movement spaces. We program acoustics, light reflectance, load zones, and ventilation variables.",
      details: [
        "Acoustic impact mapping for luxury high-rises",
        "Biometric heat & traffic pattern modeling",
        "3D spatial software layout renderings of the final configuration"
      ],
      unsplashImage: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200"
    },
    {
      number: "02",
      title: "Authorized Global Brand Curation",
      icon: Gem,
      description: "We bypass standard product listing catalogs. We curates direct authorized hardware platforms matching global luxury hotel and professional athletic specifications.",
      details: [
        "Authorized distributor status for Technogym",
        "Custom heavy-duty plates & custom paint matching",
        "High-density commercial cardiovascular suites"
      ],
      unsplashImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200"
    },
    {
      number: "03",
      title: "White-Glove Delivery & Installation",
      icon: Settings,
      description: "Our accredited technicians execute high-precision calibration and structural assemblies. No third-party contractors—only certified logistical operators.",
      details: [
        "Floor alignment & heavy rack floor bolting",
        "Smart console networking, IoT setups, & telemetry sync",
        "Post-install safety certification audits"
      ],
      unsplashImage: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200"
    },
    {
      number: "04",
      title: "Predictive Maintain & Lifetime Support",
      icon: ShieldAlert,
      description: "We shield your investment from degradation. Our predictive diagnostics and routine engineering checkups maximize facility lifespan and ensure traveler safety.",
      details: [
        "Routine structural inspections & cables lubrication",
        "Priority emergency breakdown on-site visits",
        "Software updates & hardware calibration checks"
      ],
      unsplashImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200"
    }
  ];

  return (
    <section id="services" className="relative bg-zinc-50 text-zinc-950 py-32 px-6 md:px-12 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Subtle decorative background text */}
        <div className="absolute right-0 top-1/4 translate-x-12 opacity-[0.02] text-[15rem] leading-none font-black tracking-tighter select-none pointer-events-none hidden lg:block">
          ENGINEER
        </div>

        {/* Section Header */}
        <div className="flex flex-col gap-6 mb-20 max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-zinc-400">
            03 / Our Delivery Frame
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-zinc-900 font-sans">
            From architectural blueprint <span className="font-semibold text-zinc-950">to initial lift.</span>
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-xl">
            We operate of full-lifecycle accountability. Our unified team guides you flawlessly across construction, authorized logistics, software calibration, and lifetime proactive engineering support.
          </p>
        </div>

        {/* Interactive Tab Layout & Photo Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch min-h-[400px]">
          
          {/* Tabs Menu List */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {steps.map((step, index) => {
                const isActive = activeTab === index;
                const Icon = step.icon;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-500 flex items-start gap-5 cursor-pointer ${
                      isActive
                        ? "border-zinc-950 bg-white shadow-xl shadow-zinc-200/50"
                        : "border-transparent hover:border-zinc-200"
                    }`}
                  >
                    <span className={`text-sm font-extrabold tracking-widest ${isActive ? 'text-amber-500' : 'text-zinc-300'}`}>
                      {step.number}
                    </span>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-zinc-950' : 'text-zinc-400'}`} />
                        <h3 className={`text-base font-bold tracking-tight uppercase ${isActive ? 'text-zinc-950 font-bold' : 'text-zinc-500 font-medium'}`}>
                          {step.title}
                        </h3>
                      </div>
                      {isActive && (
                        <p className="text-zinc-600 text-sm font-light leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300 pt-1">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Consultation Navigation */}
            <div className="pt-6 border-t border-zinc-200 mt-6 flex justify-between items-center px-4 self-end w-full">
              <span className="text-zinc-500 text-xs font-semibold tracking-wider uppercase">Are you building or planning a space right now?</span>
              <a href="#/contact" className="text-zinc-900 text-xs font-black tracking-widest uppercase flex items-center gap-1 group">
                <span>Start consultation</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Render Active Image Overlay */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-zinc-200 shadow-2xl min-h-[400px] lg:min-h-0 flex items-end">
            <div className="absolute inset-0 z-0">
              <img
                src={steps[activeTab].unsplashImage}
                alt={steps[activeTab].title}
                className="w-full h-full object-cover transition-all duration-[1500s] ease-linear scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
            </div>

            <div className="relative z-10 p-10 space-y-4">
              <span className="text-amber-500 text-xs font-extrabold uppercase tracking-[0.25em]">SPECIFICATION STANDARD</span>
              <h4 className="text-white text-2xl font-bold tracking-tight">
                {steps[activeTab].title}
              </h4>
              
              <ul className="grid grid-cols-1 gap-2.5 pt-2">
                {steps[activeTab].details.map((detail, index) => (
                  <li key={index} className="flex items-center gap-3 text-zinc-300 text-sm font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
