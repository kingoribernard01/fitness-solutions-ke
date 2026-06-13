import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ShutterHero from "./components/ShutterHero"; // Section 1: Hero
import TrustWall from "./components/TrustWall"; // Section 2: Trusted by Leading Organizations
import SectorsGrid from "./components/SectorsGrid"; // Section 3: Who We Serve
import FeaturedProjects from "./components/FeaturedProjects"; // Section 4: Featured Projects Showcase
import EndToEndSolutions from "./components/EndToEndSolutions"; // Section 5: End to End Methodology
import ProductShowcase from "./components/ProductShowcase"; // Section 6: Outcome Product Showcase
import WhyUs from "./components/WhyUs"; // Section 7: Strategic Trust & Benefits
import Testimonials from "./components/Testimonials"; // Section 8: Elite Testimonials
import AboutPreview from "./components/AboutPreview"; // Section 9: Strategic About Context
import FinalCTA from "./components/FinalCTA"; // Section 10: Master Call to Action Panel
import Footer from "./components/Footer";
import SolutionsView from "./components/SolutionsView"; // Dedicated high-end Solutions page with 12 sections
import ProjectsView from "./components/ProjectsView"; // Dedicated luxury Projects/Portfolio page with 11 sections
import ProductsView from "./components/ProductsView"; // Dedicated non-ecommerce Products/Advisory page with 15 sections
import AboutView from "./components/AboutView"; // Dedicated high-fidelity About page with 13 sections
import ContactView from "./components/ContactView"; // Comprehensive Contact page with 10 sections
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "solutions" | "projects" | "products" | "about" | "contact" >("home");

  // Dynamic Page-Specific SEO Metadata Injector
  useEffect(() => {
    let title = "Fitness Solutions Kenya | Premium Gym Equipment & Commercial Facility Design";
    let desc = "Fitness Solutions is Kenya's leading supplier of premium gym equipment and turnkey physical wellness facilities. Specializing in commercial gym design, home gym design, hotel health centers, and predictive fitness equipment maintenance in Nairobi, Mombasa, and East Africa.";
    let canon = "https://fitnesssolutions.co.ke";

    switch (currentView) {
      case "home":
        title = "Fitness Solutions Kenya | Premium Gym & Fitness Equipment Kenya";
        desc = "Buy premium fitness equipment in Kenya. Fitness Solutions is East Africa's leading supplier of commercial and home gym equipment, setup, and facility design.";
        canon = "https://fitnesssolutions.co.ke";
        break;
      case "solutions":
        title = "Fitness Facility Solutions & Gym Installation Kenya | Gym Design";
        desc = "Professional fitness facility solutions and gym installation in Kenya. Complete 2D/3D gym design, professional spacing, and expert planning for commercial centers.";
        canon = "https://fitnesssolutions.co.ke/#/solutions";
        break;
      case "projects":
        title = "Commercial Gym Projects & Installations Kenya | Portfolio";
        desc = "Explore our portfolio of completed commercial gym installations and fitness facility projects in Kenya. Certified hotel fit-outs and residential wellness designs.";
        canon = "https://fitnesssolutions.co.ke/#/projects";
        break;
      case "products":
        title = "Gym Equipment Suppliers Kenya | Commercial Fitness Equipment";
        desc = "Top fitness & gym equipment suppliers in Kenya. Explore our premium commercial fitness equipment catalog including cardio, strength, and customized stacks.";
        canon = "https://fitnesssolutions.co.ke/#/products";
        break;
      case "about":
        title = "About Us | Fitness Solutions & Equipment Company Kenya";
        desc = "The premier fitness equipment company in Kenya. We deliver premium workspace solutions, curated international gym brands, and expert consultancy across East Africa.";
        canon = "https://fitnesssolutions.co.ke/#/about";
        break;
      case "contact":
        title = "Contact Us | Gym Equipment Suppliers Nairobi, Kenya";
        desc = "Get in touch with Nairobi's premier gym equipment suppliers. Request a custom quote for commercial or home gym installations, layout planning, and maintenance.";
        canon = "https://fitnesssolutions.co.ke/#/contact";
        break;
    }

    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", desc);
    }

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute("href", canon);
    }
  }, [currentView]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#/solutions")) {
        setCurrentView("solutions");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash.startsWith("#/projects") || hash.startsWith("#/portfolio")) {
        setCurrentView("projects");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash.startsWith("#/products") || hash.startsWith("#/showroom")) {
        setCurrentView("products");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash.startsWith("#/about")) {
        setCurrentView("about");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash.startsWith("#/contact") || hash.startsWith("#/consultation")) {
        setCurrentView("contact");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash.startsWith("#/")) {
        // Keep view as is, scroll to custom id hash
      } else {
        setCurrentView("home");
      }
    };

    // Run once at start to capture direct deep-links
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="bg-zinc-950 text-white min-h-screen selection:bg-amber-500 selection:text-zinc-950 overflow-x-hidden w-full font-sans antialiased">
      {/* Prime Header Navigation Deck */}
      <Navbar />

      {currentView === "home" ? (
        <>
          {/* SECTION 1: Kinetic Shutter Landing Hero & Brand Authority */}
          <ShutterHero />

          {/* SECTION 2: Monochrome Logo Platform & Sovereign Trust */}
          <TrustWall />

          {/* SECTION 3: Vertical Curation Suites & Service Cards */}
          <SectorsGrid />

          {/* SECTION 4: High-Fidelity Completed Architectural Works */}
          <FeaturedProjects />

          {/* SECTION 5: Integrated Strategic End-to-End Solutions */}
          <EndToEndSolutions />

          {/* SECTION 6: Biological Outcome Category Product Showcase */}
          <ProductShowcase />

          {/* SECTION 7: Uncompromising Capability & Trust Pillars */}
          <WhyUs />

          {/* SECTION 8: Real-Site Verified Institutional Testimonials */}
          <Testimonials />

          {/* SECTION 9: About Studio Mission and Context Preview */}
          <AboutPreview />

          {/* SECTION 10: Final High-Conversion Call to Action Audit Panel */}
          <FinalCTA />
        </>
      ) : currentView === "solutions" ? (
        <SolutionsView onViewHome={() => { window.location.hash = "#"; }} />
      ) : currentView === "projects" ? (
        <ProjectsView onViewHome={() => { window.location.hash = "#"; }} />
      ) : currentView === "products" ? (
        <ProductsView onViewHome={() => { window.location.hash = "#"; }} />
      ) : currentView === "about" ? (
        <AboutView onViewHome={() => { window.location.hash = "#"; }} />
      ) : (
        <ContactView onViewHome={() => { window.location.hash = "#"; }} />
      )}

      {/* Elite B2B footer coordinates */}
      <Footer />

      {/* Persistent global WhatsApp dialogue touchpoint */}
      <FloatingWhatsApp />
    </div>
  );
}

