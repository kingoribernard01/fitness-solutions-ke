import React from "react";
import { Send, PhoneCall, CheckCircle, FileSpreadsheet, ShieldCheck } from "lucide-react";

export default function FinalCTA() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hello Fitness Solutions Kenya. I would like to consult on a premium fitness facility project.");
    window.open(`https://wa.me/254701165550?text=${message}`, "_blank");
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
                  window.location.hash = "#/contact";
                }}
                className="w-full p-4 rounded-2xl bg-white hover:bg-amber-500 hover:text-zinc-950 active:scale-98 text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Request Custom Layout Quote</span>
              </button>

              <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl space-y-2 text-center sm:text-left">
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-extrabold block">DIRECT CONTACT COORDINATES //</span>
                <div className="text-xs space-y-1.5 font-mono text-zinc-400">
                  <p>TEL: <a href="tel:+254701165550" className="hover:text-amber-500 text-zinc-200 font-bold">+254 701 165 550</a> / <a href="tel:+254721638968" className="hover:text-amber-500 text-zinc-200 font-bold">+254 721 638 968</a></p>
                  <p>EMAIL: <a href="mailto:projects@fitnesssolutions.co.ke" className="hover:text-amber-500">projects@fitnesssolutions.co.ke</a></p>
                  <p>SUITE: Halmstad House, Karen Main Bypass, Nairobi</p>
                </div>
              </div>

            </div>

            {/* Direct Assurance Badges */}
            <div className="space-y-3.5 pt-4 border-t border-zinc-905 font-mono text-[10px] text-zinc-500">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <span>SLA GUARANTEE: Site audit completed in 48 hours.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>BIOMECHANICAL WARRANTY: Global brand standard coverage.</span>
              </div>
            </div>

          </div>

          {/* Right Column: High Fidelity Information Card & Secure Link */}
          <div className="lg:col-span-7 bg-zinc-900/60 backdrop-blur-md rounded-[2rem] border border-zinc-800/80 p-8 md:p-12 shadow-2xl relative flex flex-col justify-between space-y-8 min-h-[420px]">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] select-none text-9xl font-black font-mono">
              FS
            </div>

            <div className="space-y-6 text-left">
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-mono tracking-widest text-amber-500 font-extrabold block">B2B SECURED DESIGN CLINIC</span>
                <h3 className="text-2xl font-light text-white leading-tight">
                  Your Project Layout is Custom-Engineered by Our Experts
                </h3>
              </div>

              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Rather than standard catalog selling, your facility specifications will be designed in real-time coordinates under certified architectural supervision.
              </p>

              {/* THREE REFINED VALUES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-900 space-y-1">
                  <span className="text-amber-500 font-bold font-mono text-[10px]">01 // 2D & 3D PLANS</span>
                  <p className="text-xs text-zinc-350">Accurate spacing layout configurations mapping custom cardio & weights.</p>
                </div>
                <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-900 space-y-1">
                  <span className="text-amber-500 font-bold font-mono text-[10px]">02 // BIOMECHANICAL MATCH</span>
                  <p className="text-xs text-zinc-350">Calibration of weight load parameters based on target user volume velocity.</p>
                </div>
                <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-900 space-y-1">
                  <span className="text-amber-500 font-bold font-mono text-[10px]">03 // ACOUSTIC SPECS</span>
                  <p className="text-xs text-zinc-350">Subfloor slab ratings, architectural vibration absorption buffers, and noise isolation.</p>
                </div>
                <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-900 space-y-1">
                  <span className="text-amber-500 font-bold font-mono text-[10px]">04 // RAPID EMERGENCY SLA</span>
                  <p className="text-xs text-zinc-350">Uptime coverage guarantees and fast response from our Nairobi parts hub.</p>
                </div>
              </div>
            </div>

            {/* HIGH-IMPACT REDIRECTION LINK */}
            <button
              onClick={() => {
                window.location.hash = "#/contact";
              }}
              className="w-full py-4 rounded-xl bg-amber-500 hover:bg-white text-zinc-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/10 active:translate-y-0.5"
            >
              <span>Proceed to secure contact desk</span>
              <Send className="w-4 h-4 ml-1" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
