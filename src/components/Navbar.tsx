import React, { useState, useEffect } from "react";
import { Hammer, Compass, ShieldCheck, Mail, ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    const handleHash = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener("hashchange", handleHash);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (targetId === "solutions-page") {
      window.location.hash = "#/solutions";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (targetId === "projects-page") {
      window.location.hash = "#/projects";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (targetId === "products-page") {
      window.location.hash = "#/products";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (targetId === "about-page") {
      window.location.hash = "#/about";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (targetId === "contact" || targetId === "contact-page") {
      window.location.hash = "#/contact";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (targetId === "root") {
      window.location.hash = "#";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Scroll mechanics cross-page
    const isSolutionsViewActive = 
      window.location.hash.startsWith("#/solutions") || 
      window.location.hash.startsWith("#/projects") || 
      window.location.hash.startsWith("#/portfolio") ||
      window.location.hash.startsWith("#/products") ||
      window.location.hash.startsWith("#/showroom") ||
      window.location.hash.startsWith("#/about") ||
      window.location.hash.startsWith("#/contact") ||
      window.location.hash.startsWith("#/consultation");
    if (isSolutionsViewActive) {
      window.location.hash = targetId;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 180);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = targetId;
      }
    }
  };

  const isSolutionsActive = currentHash.startsWith("#/solutions");
  const isProjectsActive = currentHash.startsWith("#/projects") || currentHash.startsWith("#/portfolio");
  const isProductsActive = currentHash.startsWith("#/products") || currentHash.startsWith("#/showroom");
  const isAboutActive = currentHash.startsWith("#/about");
  const isContactActive = currentHash.startsWith("#/contact") || currentHash.startsWith("#/consultation");

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-out py-3 ${
        scrolled ? "px-4 md:px-8 mt-2" : "px-0 mt-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ease-out flex items-center justify-between ${
          scrolled
            ? "max-w-6xl bg-zinc-950/85 backdrop-blur-xl rounded-[2rem] border border-zinc-800/60 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85),0_0_50px_rgba(245,158,11,0.03)] px-6 py-3.5"
            : "max-w-7xl px-6 md:px-12 w-full border-b border-zinc-900/30 pb-4 pt-2"
        }`}
      >
        {/* Logo Mark and Title */}
        <a
          href="#"
          onClick={(e) => handleLinkClick(e, "root")}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="relative w-8.5 h-8.5 rounded-lg bg-zinc-950 border border-amber-500/70 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:rotate-6 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
            <span className="text-amber-500 font-black text-xs tracking-wider">FS</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-white text-xs md:text-sm font-black tracking-[0.25em] transition-colors group-hover:text-amber-400">FITNESS SOLUTIONS</span>
            <span className="text-amber-500 text-[8px] tracking-[0.35em] uppercase font-bold mt-[1px]">
              EAST AFRICA
            </span>
          </div>
        </a>

        {/* Desktop Links - Elegant Space & Vibe */}
        <div className="hidden lg:flex items-center gap-7">
          <a
            href="#sectors"
            onClick={(e) => handleLinkClick(e, "sectors")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              !isSolutionsActive && !isProjectsActive && !isProductsActive && !isAboutActive && !isContactActive && currentHash === "#sectors"
                ? "text-amber-500"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Sectors
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              !isSolutionsActive && !isProjectsActive && !isProductsActive && !isAboutActive && !isContactActive && currentHash === "#sectors" ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>
          
          <a
            href="#/solutions"
            onClick={(e) => handleLinkClick(e, "solutions-page")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              isSolutionsActive ? "text-amber-500" : "text-zinc-400 hover:text-white"
            }`}
          >
            Solutions
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              isSolutionsActive ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>

          <a
            href="#/projects"
            onClick={(e) => handleLinkClick(e, "projects-page")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              isProjectsActive ? "text-amber-500" : "text-zinc-400 hover:text-white"
            }`}
          >
            Portfolio
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              isProjectsActive ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>

          <a
            href="#/products"
            onClick={(e) => handleLinkClick(e, "products-page")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              isProductsActive ? "text-amber-500" : "text-zinc-400 hover:text-white"
            }`}
          >
            Showroom
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              isProductsActive ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>

          <a
            href="#solutions"
            onClick={(e) => handleLinkClick(e, "solutions")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              !isSolutionsActive && !isProjectsActive && !isProductsActive && !isAboutActive && !isContactActive && currentHash === "#solutions"
                ? "text-amber-500"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Methodology
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              !isSolutionsActive && !isProjectsActive && !isProductsActive && !isAboutActive && !isContactActive && currentHash === "#solutions" ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>

          <a
            href="#/about"
            onClick={(e) => handleLinkClick(e, "about-page")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              isAboutActive ? "text-amber-500" : "text-zinc-400 hover:text-white"
            }`}
          >
            About Us
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              isAboutActive ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>

          <a
            href="#/contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className={`transition-all duration-300 text-[10.5px] font-bold tracking-[0.25em] uppercase relative pb-1.5 group ${
              isContactActive ? "text-amber-500" : "text-zinc-400 hover:text-white"
            }`}
          >
            Contact
            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 transition-all duration-300 transform scale-0 origin-center ${
              isContactActive ? "scale-100" : "group-hover:scale-100 group-hover:bg-zinc-500"
            }`} />
          </a>
        </div>

        {/* Call to action */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className="group relative px-6 py-2.5 rounded-full overflow-hidden bg-white text-zinc-950 hover:text-white text-[10.5px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-out active:translate-y-0.5 shadow-lg shadow-black/20"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-500 to-amber-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left z-0" />
            <span className="relative z-10 flex items-center gap-2">
              <span>Consultation</span>
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-zinc-200 hover:text-amber-500 transition-all p-2 rounded-xl bg-zinc-900/50 border border-zinc-800/60"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-[82px] bg-zinc-950/95 backdrop-blur-2xl border border-zinc-900 rounded-[2rem] p-6 flex flex-col gap-4 lg:hidden animate-in fade-in slide-in-from-top-4 duration-300 z-[101] shadow-[0_25px_50px_rgba(0,0,0,0.9)] max-h-[calc(100vh-100px)] overflow-y-auto">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-zinc-650 text-zinc-550 block font-mono border-b border-zinc-900 pb-2 text-left">Navigation Directory</span>
          <a
            href="#sectors"
            onClick={(e) => handleLinkClick(e, "sectors")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              !isSolutionsActive && !isProjectsActive && !isProductsActive && !isAboutActive && !isContactActive && currentHash === "#sectors" ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            Sectors
          </a>
          <a
            href="#/solutions"
            onClick={(e) => handleLinkClick(e, "solutions-page")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              isSolutionsActive ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            Solutions Deck
          </a>
          <a
            href="#/projects"
            onClick={(e) => handleLinkClick(e, "projects-page")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              isProjectsActive ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            Architectural Portfolio
          </a>
          <a
            href="#/products"
            onClick={(e) => handleLinkClick(e, "products-page")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              isProductsActive ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            Equipment Showroom
          </a>
          <a
            href="#solutions"
            onClick={(e) => handleLinkClick(e, "solutions")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              !isSolutionsActive && !isProjectsActive && !isProductsActive && !isAboutActive && !isContactActive && currentHash === "#solutions" ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            Methodology
          </a>
          <a
            href="#/about"
            onClick={(e) => handleLinkClick(e, "about-page")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              isAboutActive ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            About Us
          </a>
          <a
            href="#/contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className={`transition-colors text-xs font-bold tracking-[0.2em] uppercase py-2 text-left ${
              isContactActive ? "text-amber-500" : "text-zinc-300 hover:text-white"
            }`}
          >
            Contact
          </a>
          <div className="h-px bg-zinc-900 my-2" />
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className="w-full py-4 rounded-xl bg-amber-500 text-zinc-950 hover:bg-amber-400 text-center text-xs font-black tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10"
          >
            <span>Request consultation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  );
}
