"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <span className="text-white font-bold text-lg tracking-tight">Gayan.</span>
        <div className="hidden md:flex items-center gap-8">
          <a href="#work" className="text-white/60 hover:text-white text-sm transition-colors">Work</a>
          <a href="#services" className="text-white/60 hover:text-white text-sm transition-colors">Services</a>
          <a href="#about" className="text-white/60 hover:text-white text-sm transition-colors">About</a>
          <a href="#contact" className="text-white/60 hover:text-white text-sm transition-colors">Contact</a>
        </div>
        <a
          href="mailto:gayan@getlayup.com"
          className="text-sm text-white/60 hover:text-white transition-colors hidden md:block"
        >
          gayan@getlayup.com
        </a>
      </div>
    </nav>
  );
}
