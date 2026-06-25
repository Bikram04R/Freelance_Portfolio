import React, { useState, useEffect, useRef } from "react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [showLens, setShowLens] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lastClientPos = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    // Check if device supports hover cursor (desktop mouse)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    setIsDesktop(mediaQuery.matches);
    const handleMediaChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  const updateMousePos = (clientX: number, clientY: number) => {
    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setMousePos({
        x: clientX - rect.left,
        y: clientY - rect.top,
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (showLens && lastClientPos.current.x !== -1000) {
        updateMousePos(lastClientPos.current.x, lastClientPos.current.y);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showLens]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    lastClientPos.current = { x: e.clientX, y: e.clientY };
    updateMousePos(e.clientX, e.clientY);
    if (!showLens) setShowLens(true);
  };

  const handleMouseLeave = () => {
    setShowLens(false);
  };

  // Typographic Layout rendered twice (for normal and zoomed layers)
  const renderHeading = (isZoomed = false) => (
    <div
      className="relative z-10 w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center select-none pointer-events-none"
    >
      {/* Left Column: Heading Text */}
      <div className="lg:col-span-7 text-left w-full">
        <h1 className="font-heading text-[9vw] sm:text-[8vw] md:text-[6.5vw] lg:text-[5vw] font-black uppercase leading-[0.85] tracking-tight text-text-theme flex flex-wrap items-baseline gap-x-5">
          <span>Creative</span>
          <span className="font-signature text-[9vw] sm:text-[8.5vw] md:text-[6.5vw] lg:text-[5.2vw] font-light text-gold tracking-wide lowercase normal-case ml-2 select-none">
            visual
          </span>
        </h1>
        <h1 className="font-heading text-[11vw] sm:text-[10vw] md:text-[8.2vw] lg:text-[6.8vw] font-black uppercase leading-[0.78] tracking-tight text-text-theme lowercase">
          designer
        </h1>
      </div>

      {/* Right Column: Portrait Card (invisible in zoomed layer to avoid double rendering) */}
      <div className={`lg:col-span-5 flex justify-center items-center w-full ${isZoomed ? "invisible" : "visible"}`}>
        {!isZoomed && (
          <div
            className="relative w-[210px] sm:w-[230px] md:w-[250px] aspect-[3/4] rounded-2xl p-1.5 glass-card shadow-2xl overflow-hidden group pointer-events-auto"
            style={{ transform: "rotate(2deg)" }}
          >
            {/* Glass sheen highlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-glow/5 via-transparent to-gold/5 opacity-50 z-10 pointer-events-none" />

            {/* The Portrait Image */}
            <img
              src="/bikram.jpg"
              alt="B Bikram Portrait"
              className="w-full h-full object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-700 pointer-events-none"
            />

            {/* Inner Glow Border */}
            <div className="absolute inset-1.5 border border-card-border rounded-lg pointer-events-none z-20" />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 lg:px-24 overflow-hidden bg-transparent cursor-none"
    >
      {/* Decorative Parallax Background Circle */}
      <div className="hero-circle-1 absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] md:w-[45vw] md:h-[45vw] rounded-full border border-white/[0.015] bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.01)_0%,transparent_70%)] pointer-events-none -z-10" />

      {/* Main Content Wrapper (linked to GSAP scroll animations) */}
      <div ref={wrapperRef} className="hero-content-wrapper w-full flex justify-center py-20 relative">
        {renderHeading(false)}

        {/* Heading Container: Zoomed Overlay Layer */}
        {isDesktop && showLens && (
          <div
            style={{
              clipPath: `circle(65px at ${mousePos.x}px ${mousePos.y}px)`,
              transform: "scale(1.12)",
              transformOrigin: `${mousePos.x}px ${mousePos.y}px`,
              textShadow: "2.5px 0px 0.5px rgba(255, 0, 80, 0.8), -2.5px 0px 0.5px rgba(0, 242, 254, 0.8)",
              pointerEvents: "none",
            }}
            className="absolute inset-0 w-full flex justify-center py-20 z-20"
          >
            {renderHeading(true)}
          </div>
        )}

      </div>


      {/* Bottom Status Details Grid */}
      <div className="absolute bottom-12 left-6 right-6 md:left-12 md:right-12 lg:left-24 lg:right-24 flex justify-between items-end border-t border-card-border pt-8 z-10 select-none">
        {/* Left Side Status */}
        <div className="flex flex-col gap-2 max-w-xs md:max-w-md">
          <span className="text-[9px] md:text-[10px] font-semibold tracking-[0.3em] uppercase text-text-muted">
            {PORTFOLIO_CONFIG.personal.role.split("/")[0]}
          </span>
          <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-text-theme/75">
            {PORTFOLIO_CONFIG.personal.bioShort}
          </span>
        </div>

        {/* Right Side Status */}
        <div className="flex flex-col gap-1 text-right">
          <span className="text-[10px] md:text-xs font-semibold tracking-wider text-text-theme/80">
            {PORTFOLIO_CONFIG.personal.location.split("/")[0]}
          </span>
          <span className="text-[9px] md:text-[10px] font-mono tracking-widest text-text-muted uppercase mt-1">
            {PORTFOLIO_CONFIG.personal.location.split("/")[1] || "BORN IN SAINT-P"}
          </span>
        </div>
      </div>
    </section>
  );
};
