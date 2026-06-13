import React, { useState } from "react";
import { Mail, Phone, MapPin, Compass, Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sector: "hotel",
    dimensions: "100-250",
    message: ""
  });

  const sectors = [
    { value: "hotel", label: "Hotel / Luxury Resort" },
    { value: "residential", label: "Residential Estate Development" },
    { value: "home", label: "Private Estate Home Gym" },
    { value: "commercial", label: "Commercial Athletic Center" },
    { value: "corporate", label: "Corporate Wellness Office" },
    { value: "academic", label: "Academic / University Institution" }
  ];

  const sizes = [
    { value: "under-100", label: "Under 100 sq. meters" },
    { value: "100-250", label: "100 - 250 sq. meters" },
    { value: "250-500", label: "250 - 500 sq. meters" },
    { value: "above-500", label: "500+ sq. meters" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate luxury appointment booking
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-zinc-950 text-white py-32 px-6 md:px-12 border-t border-zinc-900">
      
      {/* Background radial soft light gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.03)_0%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Block: Contact Credentials & Address */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-500 block">
                05 / Facility Audit Workspace
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-tight text-white">
                Initiate <br/>
                <span className="font-semibold text-white">your wellness architecture.</span>
              </h2>
              <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-sm">
                Request a comprehensive 3D spatial layout layout and equipment calibration audit. Our team coordinates directly with your engineers, developers, or interior decorators.
              </p>
            </div>

            {/* Direct Coordinates */}
            <div className="space-y-6 pt-6 border-t border-zinc-900">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest leading-none mb-1.5">Primary Headquarters</h4>
                  <p className="text-zinc-400 text-sm font-light">
                    Sovereign Suites Level 4, Westlands Rd,<br/>
                    Westlands, Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest leading-none mb-1.5">Advisory Deck</h4>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    +254 (0) 722 000 000<br/>
                    +254 (0) 733 000 000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest leading-none mb-1.5">Electronic Dispatch</h4>
                  <p className="text-zinc-400 text-sm font-light">
                    concierge@fitnesssolutions.co.ke<br/>
                    projects@fitnesssolutions.co.ke
                  </p>
                </div>
              </div>
            </div>

            {/* Availability Indicator */}
            <div className="p-4 rounded-2xl bg-zinc-900/30 border border-zinc-900 flex items-center gap-3">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <div className="text-xs text-zinc-400 font-light">
                <span className="font-semibold text-zinc-300">Engineering Staff Active:</span> Response within 3 hours.
              </div>
            </div>

          </div>

          {/* Right Block: Interactive Form */}
          <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-900 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] select-none text-9xl font-black font-mono">
              FS
            </div>

            {formSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center py-16 space-y-6 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <CheckCircle className="w-10 h-10 stroke-[1.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-tight text-white">Auditing Workspace Initialized</h3>
                  <p className="text-zinc-400 text-sm font-light max-w-sm leading-relaxed mx-auto">
                    A dedicated architectural consultant has been assigned to your project request. A layout request ticket has been dispatched.
                  </p>
                </div>
                <ul className="text-left text-xs bg-zinc-950 border border-zinc-900 rounded-xl p-4 space-y-2 text-zinc-500 font-light max-w-xs w-full">
                  <li><span className="font-semibold text-zinc-400">Assigned:</span> Senior Wellness Designer</li>
                  <li><span className="font-semibold text-zinc-400">Response standard:</span> &lt; 3 business hours</li>
                  <li><span className="font-semibold text-zinc-400">SLA level:</span> High-Priority Audit</li>
                </ul>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white hover:border-zinc-700 mt-4"
                >
                  Change details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block">Name of Architect / Developer</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-zinc-950 border border-zinc-800/80 rounded-xl px-4 py-3 h-12 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 transition-colors"
                    />
                  </div>

                  {/* Mail Input */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block">Electronic Corporate Mail</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@resortdeveloper.com"
                      className="w-full bg-zinc-950 border border-zinc-800/80 rounded-xl px-4 py-3 h-12 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block">Direct Contact Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+254 722 000 000"
                      className="w-full bg-zinc-950 border border-zinc-800/80 rounded-xl px-4 py-3 h-12 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 transition-colors"
                    />
                  </div>

                  {/* Sector select */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block">Bespoke Sector Verticals</label>
                    <select
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800/80 rounded-xl px-4 py-3 h-12 text-sm text-white focus:outline-none focus:border-amber-500/40 transition-colors appearance-none"
                    >
                      {sectors.map((sec) => (
                        <option key={sec.value} value={sec.value} className="bg-zinc-950 text-white">
                          {sec.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {/* Space size segment */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block">Spatial Footprint Square Meters</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {sizes.map((sz) => {
                        const selected = formData.dimensions === sz.value;
                        return (
                          <button
                            key={sz.value}
                            type="button"
                            onClick={() => setFormData({ ...formData, dimensions: sz.value })}
                            className={`px-3 py-2.5 rounded-xl border text-xs text-center font-bold tracking-tight uppercase cursor-pointer transition-all ${
                              selected
                                ? "border-amber-500 bg-amber-500/10 text-white"
                                : "border-zinc-800/80 bg-zinc-950 text-zinc-400 hover:border-zinc-700"
                            }`}
                          >
                            {sz.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Physical message description */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block">Brief Spatial Intent / Notes</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline any key brand design, equipment curves, acoustics concerns, or concrete deadlines here..."
                      className="w-full bg-zinc-950 border border-zinc-800/80 rounded-xl p-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Submits form */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-white text-zinc-950 text-xs font-bold tracking-widest uppercase transition-all duration-300 hover:bg-amber-500 hover:text-zinc-950 active:translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Request spatial diagnostic audit</span>
                  <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="text-[10px] text-zinc-500 text-center font-light leading-relaxed pt-2">
                  We respect corporate discretion. Your layout coordinates and blueprints are protected under strict commercial mutual NDAs as a standard procedure.
                </p>

              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
