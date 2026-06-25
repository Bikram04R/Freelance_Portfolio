import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";

interface AboutProps {
  onOpenVideoShowcase: () => void;
  onOpenWebShowcase: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenVideoShowcase, onOpenWebShowcase }) => {
  const cards = PORTFOLIO_CONFIG.projects;
  const [activeIndex, setActiveIndex] = useState(0);

  const cycleStack = () => {
    setActiveIndex((prev) => (prev + 1) % cards.length);
  };

  const handleDragEnd = (_event: any, info: any) => {
    // If swiped past a threshold (120px)
    if (Math.abs(info.offset.x) > 120) {
      cycleStack();
    }
  };

  // Vector graphics for each card matching the reference video style
  const renderCardGraphic = (id: number) => {
    switch (id) {
      case 1: // Videography - Cinematic Video Camera
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full opacity-90 select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" rx="16" fill="var(--color-svg-fill)"/>
            {/* Reels */}
            <circle cx="160" cy="90" r="32" stroke="var(--color-svg-stroke)" strokeWidth="2" strokeDasharray="6 4"/>
            <circle cx="160" cy="90" r="10" fill="var(--color-svg-stroke)"/>
            <circle cx="240" cy="95" r="26" stroke="var(--color-svg-stroke)" strokeWidth="2" strokeDasharray="6 4"/>
            <circle cx="240" cy="95" r="8" fill="var(--color-svg-stroke)"/>
            {/* Camera Body */}
            <rect x="130" y="130" width="140" height="85" rx="8" fill="var(--color-svg-fill-subtle)" stroke="var(--color-text-muted)" strokeWidth="2"/>
            {/* Lens Matte Box */}
            <path d="M 270 150 L 320 130 L 320 210 L 270 190 Z" fill="#fbbf24" fillOpacity="0.08" stroke="#fbbf24" strokeWidth="2"/>
            <circle cx="295" cy="170" r="12" stroke="#fbbf24" strokeWidth="1.5" strokeOpacity="0.4"/>
            {/* Viewfinder */}
            <path d="M 150 130 L 130 110 L 105 110 L 105 130 Z" fill="var(--color-svg-fill-subtle)" stroke="var(--color-text-muted)" strokeWidth="1.5"/>
            <rect x="95" y="105" width="10" height="30" rx="2" fill="#d4af37"/>
            {/* Tripod connection */}
            <rect x="185" y="215" width="30" height="12" fill="var(--color-svg-fill-subtle)" stroke="var(--color-text-muted)" strokeWidth="1"/>
            <path d="M 200 227 L 165 275 M 200 227 L 235 275 M 200 227 L 200 280" stroke="var(--color-text-muted)" strokeWidth="2"/>
          </svg>
        );
      case 2: // Video Editing - Post Production Timeline
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full opacity-90 select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" rx="16" fill="var(--color-svg-fill)"/>
            {/* Outer Monitor / Screen */}
            <rect x="50" y="45" width="300" height="210" rx="8" fill="var(--color-svg-fill-subtle)" stroke="var(--color-text-muted)" strokeWidth="2"/>
            {/* Video Preview Area */}
            <rect x="65" y="60" width="150" height="90" rx="4" fill="var(--color-svg-fill)" stroke="var(--color-text-muted)" strokeWidth="1"/>
            <polygon points="130,90 160,105 130,120" fill="#a855f7"/>
            {/* Audio Level meters */}
            <rect x="225" y="60" width="15" height="90" rx="2" fill="var(--color-svg-fill)"/>
            <rect x="225" y="90" width="15" height="60" rx="2" fill="#22d3ee" fillOpacity="0.6"/>
            <rect x="245" y="60" width="15" height="90" rx="2" fill="var(--color-svg-fill)"/>
            <rect x="245" y="105" width="15" height="45" rx="2" fill="#22d3ee" fillOpacity="0.6"/>
            {/* Timeline divider */}
            <line x1="50" y1="165" x2="350" y2="165" stroke="var(--color-text-muted)" strokeWidth="2"/>
            {/* Tracks */}
            {/* Video Track 1 */}
            <rect x="65" y="175" width="80" height="20" rx="3" fill="#818cf8" fillOpacity="0.2" stroke="#818cf8" strokeWidth="1"/>
            <rect x="150" y="175" width="120" height="20" rx="3" fill="#818cf8" fillOpacity="0.6" stroke="#818cf8" strokeWidth="1"/>
            <rect x="275" y="175" width="60" height="20" rx="3" fill="#818cf8" fillOpacity="0.2" stroke="#818cf8" strokeWidth="1"/>
            {/* Audio Track 1 */}
            <rect x="65" y="200" width="140" height="15" rx="3" fill="#22d3ee" fillOpacity="0.5" stroke="#22d3ee" strokeWidth="1"/>
            <path d="M 75 208 L 85 203 L 95 212 L 105 204 L 115 210 L 125 202 L 135 213 L 145 205 L 155 211 L 165 203" stroke="var(--color-svg-stroke)" strokeWidth="1" strokeOpacity="0.7"/>
            <rect x="210" y="200" width="125" height="15" rx="3" fill="#22d3ee" fillOpacity="0.1" stroke="#22d3ee" strokeWidth="1"/>
            {/* Audio Track 2 */}
            <rect x="65" y="220" width="270" height="15" rx="3" fill="#22d3ee" fillOpacity="0.15" stroke="#22d3ee" strokeWidth="1"/>
            {/* Playhead line vertical */}
            <line x1="185" y1="160" x2="185" y2="245" stroke="#fbbf24" strokeWidth="2"/>
            <polygon points="180,160 190,160 185,168" fill="#fbbf24"/>
          </svg>
        );
      case 3: // Web Creation - Laptop with code
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full opacity-90 select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" rx="16" fill="var(--color-svg-fill)"/>
            {/* Code Editor Window */}
            <rect x="60" y="50" width="280" height="190" rx="8" fill="var(--color-svg-fill-subtle)" stroke="var(--color-text-muted)" strokeWidth="2"/>
            {/* Window Header Buttons */}
            <circle cx="85" cy="70" r="5" fill="#ef4444"/>
            <circle cx="100" cy="70" r="5" fill="#f59e0b"/>
            <circle cx="115" cy="70" r="5" fill="#10b981"/>
            {/* Code Lines */}
            <text x="85" y="110" fill="#f43f5e" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">const</text>
            <text x="125" y="110" fill="#38bdf8" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">BikramWeb</text>
            <text x="200" y="110" fill="var(--color-svg-stroke)" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">= () =&gt; &#123;</text>
            <text x="105" y="135" fill="#f43f5e" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">return</text>
            <text x="150" y="135" fill="var(--color-svg-stroke)" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">(</text>
            <text x="125" y="160" fill="#a855f7" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">&lt;</text>
            <text x="135" y="160" fill="#fbbf24" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">Videography</text>
            <text x="215" y="160" fill="#a855f7" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">/&gt;</text>
            <text x="125" y="185" fill="#a855f7" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">&lt;</text>
            <text x="135" y="185" fill="#22d3ee" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">VideoEditing</text>
            <text x="220" y="185" fill="#a855f7" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">/&gt;</text>
            <text x="105" y="210" fill="var(--color-svg-stroke)" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">)</text>
            <text x="85" y="230" fill="var(--color-svg-stroke)" fontFamily="ui-monospace, monospace" fontWeight="600" fontSize="12">&#125;</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="about" className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden">
      {/* Decorative aurora background glow */}
      <div className="absolute top-[25%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-emerald-950/10 dark:bg-emerald-950/10 light:bg-emerald-300/5 blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-900/10 dark:bg-blue-900/10 light:bg-blue-300/5 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Sticky Split Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center relative">
          
          {/* Left Column: Pinned Sticky Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-[calc(100vh-16rem)] flex flex-col justify-between py-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-10"
              >
                <div className="w-8 h-[1px] bg-gold" />
                <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-gold">
                  ABOUT & SERVICES
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-serif text-text-theme/90 text-lg sm:text-xl md:text-2xl font-light normal-case leading-relaxed tracking-wide mb-8"
                dangerouslySetInnerHTML={{ __html: PORTFOLIO_CONFIG.personal.statement }}
              />
            </div>

            {/* Left Column Bottom Status Info */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="border-t border-card-border pt-8 space-y-6 hidden lg:block"
            >
              <div>
                <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block mb-1">
                  AVAILABILITY STATUS
                </span>
                <span className="text-xs font-semibold text-text-theme/90 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  AVAILABLE FOR COLLABORATION
                </span>
              </div>
              <div className="flex gap-16">
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block mb-1">
                    PRIMARY STACK
                  </span>
                  <span className="text-xs font-semibold text-text-muted">
                    React / Next.js / Tailwind CSS / GSAP
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Stacked Card Pile */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative py-12 lg:py-0 w-full">
            {/* The absolute-positioned card deck container */}
            <div className="relative w-full aspect-[4/3] max-w-[500px] h-[340px] sm:h-[400px] md:h-[440px]">
              {cards.map((project, idx) => {
                const relativeIndex = (idx - activeIndex + cards.length) % cards.length;
                const isTop = relativeIndex === 0;

                // 3D stacked offsets calculations
                const scale = 1 - relativeIndex * 0.05;
                const yOffset = relativeIndex * 15;
                const opacity = 1 - relativeIndex * 0.25;

                return (
                  <motion.div
                    key={project.id}
                    style={{
                      zIndex: cards.length - relativeIndex,
                      originX: 0.5,
                      originY: 1,
                    }}
                    animate={{
                      scale: scale,
                      y: yOffset,
                      opacity: opacity,
                      pointerEvents: isTop ? "auto" : "none",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                    }}
                    drag={isTop ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={handleDragEnd}
                    onTap={() => {
                      if (isTop) {
                        if (project.id === 2) {
                          onOpenVideoShowcase();
                        } else if (project.id === 3) {
                          onOpenWebShowcase();
                        } else {
                          cycleStack();
                        }
                      }
                    }}
                    className={`absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 md:p-10 glass-card shadow-2xl flex flex-col justify-between overflow-hidden group hover:border-gold/20 transition-colors duration-300 ${
                      isTop ? "cursor-grab active:cursor-grabbing" : ""
                    }`}
                  >
                    {/* Background glowing light inside card */}
                    <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${project.themeColor} rounded-full blur-3xl opacity-50 group-hover:scale-125 transition-transform duration-700 pointer-events-none -z-10`} />

                    {/* Card Top Info */}
                    <div className="flex justify-between items-start z-10">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block mb-2">
                          {project.category}
                        </span>
                        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-text-theme tracking-tight">
                          {project.title}
                        </h3>
                      </div>
                      {/* Floating Link Arrow Icon */}
                      <a
                        href={(project.id === 2 || project.id === 3) ? "#" : "#contact"}
                        onClick={(e) => {
                          e.preventDefault();
                          if (project.id === 2) {
                            onOpenVideoShowcase();
                          } else if (project.id === 3) {
                            onOpenWebShowcase();
                          } else {
                            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="p-3.5 rounded-full border border-card-border bg-card-bg hover:border-gold hover:bg-gold hover:text-black transition-all duration-300 text-text-muted group-hover:scale-110 interactive-hover show-pointer"
                      >
                        <ArrowUpRight className="w-5 h-5 pointer-events-none" />
                      </a>
                    </div>

                    {/* Vector Drawing Graphic Area */}
                    <div className="flex-grow flex items-center justify-center my-4 overflow-hidden relative">
                      {renderCardGraphic(project.id)}
                    </div>

                    {/* Card Bottom Details */}
                    <div className="flex justify-between items-end border-t border-card-border pt-4 z-10">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block mb-0.5">
                          ROLE & YEAR
                        </span>
                        <span className="text-xs font-semibold text-text-theme/90">
                          {project.role}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-text-muted">
                        [{project.year}]
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Slider Controls underneath the deck */}
            <div className="mt-8 flex flex-col items-center gap-4 select-none">
              {/* Pagination Dots */}
              <div className="flex gap-2.5">
                {cards.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 interactive-hover ${
                      activeIndex === idx ? "bg-gold w-6 shadow-[0_0_8px_rgba(212,175,55,0.4)]" : "bg-text-theme/20 hover:bg-text-theme/40"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Cycle instructions hint */}
              <div className="flex items-center gap-2 text-text-muted text-[10px] tracking-widest uppercase font-semibold">
                <RotateCcw className="w-3 h-3 text-gold animate-spin-slow" />
                <span>TAP OR SWIPE CARD TO CYCLE DECK</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
