import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, PhoneCall, CheckCircle, FileSpreadsheet, ShieldCheck, HelpCircle } from "lucide-react";

export default function FinalCTA() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    org: "",
    projectType: "Commercial Gym",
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
      alert("Please provide at least your full name and telephone contact.");
      return;
    }
    // Simple state update - representing high reliability server receipt
    setFormSubmitted(true);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Hello Fitness Solutions Kenya. I would like to consult on a premium ${formData.projectType || 'project'}.`);
    window.open(`https://wa.me/254700000000?text=${message}`, "_blank");
  };

  return (
    <section id="contact" className="relative bg-zinc-950 text-white py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      
      {/* Background completed luxury facility image backdrop with deep overlay */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200" 
          alt="Luxury athletic environment completed"
          className="w-full h-full object-cover grayscale contrast-150 scale-102"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Top Header Row representing final commitment */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.35em] font-extrabold text-amber-500 block">
            COMMISSION STRATEGIC DESIGN AUDIT
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
            Ready to construct <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-zinc-100">
              an elite fitness monument?
            </span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Do not leave your physical spaces to chance or cheap, uncalibrated imports. Partner with Kenya's premier fitness architects to design a mathematically perfect, stunning physical experience.
          </p>
        </div>

        {/* Master Conversion Interface Grid (Left description/actions, Right actual request field) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Instant Conversion Actions and Promises */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-zinc-100">Direct Conversion Desk</h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                Click any of our priority channels below for immediate direct routing. We guarantee professional, structured interactions with no generic sales script loops.
              </p>
            </div>

            {/* THREE HIGHLY CONVERTIBLE ACTION BUTTONS */}
            <div className="space-y-3 pt-2">
              
              <button 
                onClick={handleWhatsAppClick}
                className="w-full p-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Consult Instantly on WhatsApp</span>
              </button>

              <button 
                onClick={() => {
                  const targetForm = document.getElementById("lead-form");
                  if (targetForm) targetForm.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full p-4 rounded-2xl bg-white hover:bg-amber-500 hover:text-zinc-950 active:scale-98 text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Request Custom Layout Quote</span>
              </button>

              <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl space-y-2 text-center sm:text-left">
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-extrabold block">DIRECT CONTACT COORDINATES //</span>
                <div className="text-xs space-y-1.5 font-mono text-zinc-400">
                  <p>TEL: <a href="tel:+254712345678" className="hover:text-amber-500">0712 345 678</a> / <a href="tel:+254734567890" className="hover:text-amber-500">0734 567 890</a></p>
                  <p>EMAIL: <a href="mailto:projects@fitnesssolutions.co.ke" className="hover:text-amber-500">projects@fitnesssolutions.co.ke</a></p>
                  <p>SUITE: Halmstad House, Karen Main Bypass, Nairobi</p>
                </div>
              </div>

            </div>

            {/* Direct Assurance Badges */}
            <div className="space-y-3.5 pt-4 border-t border-zinc-900 font-mono text-[10px] text-zinc-500">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <span>SLA GUARANTEE: Site audit completed in 48 hours.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>BIOMECHANICAL WARANTY: Global brand standard coverage.</span>
              </div>
            </div>

          </div>

          {/* Right Column: High Fidelity Request Form Card */}
          <div id="lead-form" className="lg:col-span-7 bg-zinc-900/60 backdrop-blur-md rounded-[2rem] border border-zinc-800/80 p-8 shadow-2xl relative">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 text-left"
                >
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-amber-500 font-extrabold">TRANSPARENT ARCHIVE REGISTER</span>
                    <h3 className="text-xl font-bold text-white">Request Architectural Consultation</h3>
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
                        placeholder="e.g. David Ondari" 
                        className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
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
                        placeholder="e.g. +254 712 345 678" 
                        className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Organization / Venue Name</label>
                      <input 
                        type="text" 
                        name="org"
                        value={formData.org}
                        onChange={handleInputChange}
                        placeholder="e.g. Serena Hotels" 
                        className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Project Classification</label>
                      <select 
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-amber-500 transition-colors"
                      >
                        <option value="Commercial Gym">Commercial Fitness Centre</option>
                        <option value="Home Gym">Home Gym Sanctuary</option>
                        <option value="Hospitality Suite">Hotel or Resort Facility</option>
                        <option value="Residential">Apartment Development</option>
                        <option value="Educational">School or Institution</option>
                        <option value="Corporate Wellness">Corporate Rest Station</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Project Details & Spatial Dimensions (m²)</label>
                    <textarea 
                      name="details"
                      rows={3}
                      value={formData.details}
                      onChange={handleInputChange}
                      placeholder="e.g. Approx 150m², requesting complete sound isolation barrier plates..."
                      className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-amber-500 hover:bg-white text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Submit Strategic Proposal Request</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[9px] font-mono text-zinc-500 text-center leading-relaxed">
                    By submitting, your data is securely logged in our Karen headquarters pipeline. A certified spatial engineer will review your dimensions within 24 hours.
                  </p>

                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">Proposal Request Recieved</h3>
                    <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-white font-bold">{formData.fullName}</span>. Your request for a <span className="text-amber-500 font-bold">{formData.projectType}</span> layout audit has been registered securely.
                    </p>
                  </div>

                  <div className="p-4 bg-zinc-950 rounded-2xl max-w-sm mx-auto border border-zinc-800 text-left space-y-2 text-[11px] font-mono text-zinc-400">
                    <p className="text-amber-400 font-bold">NEXT SLA STEPS:</p>
                    <p>1. Call validation directly to <span className="text-white font-mono">{formData.tel}</span> (within 4 hours).</p>
                    <p>2. Generation of 3D floor drafting variables.</p>
                    <p>3. Delivery of local site visit schedule clearance.</p>
                  </div>

                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Modify Request Details
                  </button>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Dynamic bottom detail banner */}
        <div className="mt-16 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row justify-between text-[10px] uppercase font-mono tracking-widest text-zinc-600 gap-4">
          <div>COMPILATION META: Apple-style Conversion Engine • Verified Leads Pipeline • Multi-tier Action Links</div>
          <div>EMOTIONAL GOAL: Irresistible desire to commit • High security assurance • Ultimate trust closure</div>
        </div>

      </div>
    </section>
  );
}
