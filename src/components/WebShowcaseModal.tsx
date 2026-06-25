import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle, 
  Sparkles, ShoppingBag, Terminal, Play, Pause, Layers, 
  Cpu, BarChart3, Settings, ShieldCheck 
} from "lucide-react";

interface WebProject {
  id: number;
  title: string;
  category: string;
  description: string;
  features: string[];
  // Future replacement system properties
  liveUrl?: string;
  previewImage?: string;
  previewVideo?: string;
}

const WEB_PROJECTS: WebProject[] = [
  {
    id: 1,
    title: "Agency Landing Page",
    category: "Landing Pages",
    description: "A high-conversion landing page designed for premium digital agencies. Features a sleek hero layout, interactive call-to-actions, product showcase, and testimonials.",
    features: ["Interactive CTA", "Product Grid Showcase", "Social Proof", "60fps Animations"],
    // liveUrl: "https://example.com" // Uncomment and fill in the future to redirect
  },
  {
    id: 2,
    title: "Director Portfolio",
    category: "Portfolio Websites",
    description: "A luxury personal branding portfolio website designed for creative directors and filmmakers. Features project galleries, interactive grids, and client testimonials.",
    features: ["Cinematic Hero", "Dynamic Filter Gallery", "Smooth Scroll Profile", "Personal Branding"],
  },
  {
    id: 3,
    title: "Corporate Business Portal",
    category: "Business Websites",
    description: "A modern corporate business website designed for premium consulting agencies. Includes company introductions, service listings, team profiles, and interactive contact forms.",
    features: ["Corporate Intro", "Service Listings Layouts", "Interactive Forms", "SEO Optimized Design"],
  },
  {
    id: 4,
    title: "Luxury E-Commerce Shop",
    category: "E-Commerce Stores",
    description: "An editorial-grade shopping platform for luxury brands. Features high-end product grids, shopping cart UI mockups, promotional banners, and responsive filters.",
    features: ["Premium Product Grid", "Cart Interaction", "Promo Banner Grid", "Dynamic Search & Filters"],
  },
  {
    id: 5,
    title: "Analytics SaaS Dashboard",
    category: "SaaS Platforms",
    description: "A next-generation business metrics analytics software dashboard. Features responsive sidebars, data charts, active indicators, and pricing comparisons.",
    features: ["Sidebar Navigation", "Interactive Charts", "Stat Indicators", "Pricing Comparison Card"],
  },
  {
    id: 6,
    title: "Custom Data Web App",
    category: "Custom Web Applications",
    description: "A database-driven custom admin portal web application. Displays responsive tables, user profiles, active indicators, and database search structures.",
    features: ["Admin Portal", "Interactive Data Tables", "User Management UI", "Search & Sort Logic"],
  }
];

interface WebShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WebShowcaseModal: React.FC<WebShowcaseModalProps> = ({ isOpen, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevActiveIndex, setPrevActiveIndex] = useState(-1);

  // Cycle the deck forward
  const handleNext = () => {
    setPrevActiveIndex(activeIndex);
    setActiveIndex((prev) => (prev + 1) % WEB_PROJECTS.length);
  };

  // Cycle the deck backward
  const handlePrev = () => {
    setPrevActiveIndex(activeIndex);
    setActiveIndex((prev) => (prev - 1 + WEB_PROJECTS.length) % WEB_PROJECTS.length);
  };

  // Handle keydown for keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDragEnd = (_event: any, info: any) => {
    if (info.offset.x < -100) {
      handleNext();
    } else if (info.offset.x > 100) {
      handlePrev();
    }
  };

  // Render browser preview UI/UX mockup
  const renderBrowserMockup = (project: WebProject) => {
    // Future integration checks
    if (project.previewVideo) {
      return (
        <video
          src={project.previewVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      );
    }
    if (project.previewImage) {
      return (
        <img
          src={project.previewImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      );
    }

    // Default beautiful placeholder designs
    switch (project.category) {
      case "Landing Pages":
        return (
          <div className="w-full h-full bg-[#03010b] text-white text-[7px] overflow-hidden flex flex-col justify-between p-3 select-none relative font-sans">
            {/* Cyberpunk grid backdrop */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.03)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
            <div className="absolute top-[20%] left-[-10%] w-[100px] h-[100px] bg-fuchsia-500/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-[20%] right-[-10%] w-[100px] h-[100px] bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

            {/* Header Mockup */}
            <div className="flex justify-between items-center border-b border-fuchsia-500/20 pb-1 z-10">
              <div className="flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-fuchsia-500 animate-pulse" />
                <span className="font-mono font-black tracking-widest text-[6px] text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-400 to-cyan-400">NEXUS.IO</span>
              </div>
              <div className="flex gap-2.5 text-zinc-500 text-[4px] font-mono tracking-widest">
                <span className="text-cyan-400">CORE_UNIT</span>
                <span className="hover:text-fuchsia-400 transition-colors">TERMINAL</span>
                <span className="hover:text-fuchsia-400 transition-colors">LOGS</span>
              </div>
            </div>

            {/* Hero Content */}
            <div className="flex-grow flex flex-col justify-center items-center text-center gap-1.5 py-1 z-10">
              <div className="flex items-center gap-1 px-1.5 py-0.2 bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-400 tracking-wider uppercase font-mono text-[3.8px] rounded">
                <span className="w-1 h-1 bg-fuchsia-400 rounded-full animate-ping" />
                SYSTEM INITIALIZED // PROTOCOL 77
              </div>
              
              <div className="relative my-0.5">
                {/* Central circular radar effect */}
                <div className="absolute -inset-4 rounded-full border border-cyan-500/15 animate-[spin_10s_linear_infinite]" />
                <div className="absolute -inset-2 rounded-full border border-fuchsia-500/10 animate-[spin_6s_linear_infinite_reverse]" />
                <h4 className="font-black text-[12px] leading-none uppercase text-white tracking-tighter relative">
                  OVERRIDE <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">REALITY</span>
                </h4>
              </div>

              <p className="text-[3.8px] text-zinc-400 max-w-[150px] leading-relaxed font-mono">
                Decentralized neural layer proxy for instant asset streaming and low-latency smart execution.
              </p>
              
              <div className="flex gap-2 mt-1 z-20">
                <span className="show-pointer px-2.5 py-0.8 bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white font-extrabold rounded-sm shadow-[0_0_12px_rgba(244,63,94,0.3)] hover:opacity-90 transition-opacity">
                  ENTER VOID
                </span>
                <span className="show-pointer px-2.5 py-0.8 bg-black/85 border border-cyan-500/30 text-cyan-300 font-extrabold rounded-sm hover:border-cyan-400 transition-colors">
                  VIEW_DOCS.SH
                </span>
              </div>
            </div>

            {/* Footer Metrics */}
            <div className="flex justify-between items-center border-t border-cyan-500/20 pt-1.5 z-10 text-[3.8px] text-zinc-500 font-mono">
              <span className="flex items-center gap-1">NODE: <strong className="text-cyan-400">ONLINE_A5</strong></span>
              <span className="text-fuchsia-400">LATENCY: 4.8MS</span>
            </div>
          </div>
        );
      case "Portfolio Websites":
        return (
          <div className="w-full h-full bg-[#FAF7F2] text-[#1F1F1F] text-[7px] overflow-hidden flex flex-col justify-between p-3.5 select-none relative font-serif">
            {/* Fine line border decorations */}
            <div className="absolute inset-2 border border-[#1F1F1F]/5 pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-end border-b border-[#1F1F1F]/10 pb-1.5 z-10 font-serif">
              <div>
                <span className="font-black tracking-widest text-[7px] text-[#1F1F1F] uppercase">BIKRAM</span>
                <span className="font-sans text-[3.5px] tracking-widest text-[#1F1F1F]/50 block mt-0.2 font-light">STUDIO ®</span>
              </div>
              <span className="font-sans text-[4px] uppercase tracking-widest font-semibold text-[#1F1F1F]/70">EXHIBITION 26</span>
            </div>

            {/* Editorial Layout */}
            <div className="flex-grow grid grid-cols-12 gap-3 items-center py-2 z-10">
              {/* Left Column: List of Works with Large Serif Numerals */}
              <div className="col-span-5 text-left flex flex-col gap-1.5 justify-center">
                <span className="font-sans text-[3px] tracking-widest text-[#1F1F1F]/40 uppercase font-bold">SELECTED ARCHIVE</span>
                <div className="space-y-1">
                  <div className="flex items-baseline gap-1 border-b border-[#1F1F1F]/5 pb-0.5">
                    <span className="font-mono text-[3.5px] text-[#1F1F1F]/40">01</span>
                    <span className="text-[5.5px] font-bold tracking-wide uppercase hover:italic transition-all">SILENCE IN THE DEEP</span>
                  </div>
                  <div className="flex items-baseline gap-1 border-b border-[#1F1F1F]/5 pb-0.5">
                    <span className="font-mono text-[3.5px] text-[#1F1F1F]/40">02</span>
                    <span className="text-[5.5px] font-medium tracking-wide uppercase">THE TACTILE ARCH</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-[3.5px] text-[#1F1F1F]/40">03</span>
                    <span className="text-[5.5px] font-medium tracking-wide uppercase">CHRONOS WAVE</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Photography Frame with Offset Portrait */}
              <div className="col-span-7 flex justify-end items-center pr-1">
                <div className="relative">
                  {/* Decorative background paper shadow */}
                  <div className="absolute inset-0 bg-[#EFECE6] border border-[#1F1F1F]/5 translate-x-1.5 translate-y-1.5 rounded-sm -z-10" />
                  
                  <div className="w-[85px] aspect-[4/3] bg-[#2C2C2B] p-1 border border-[#1F1F1F]/10 rounded-sm flex flex-col justify-between">
                    {/* Simulated elegant image/canvas */}
                    <div className="w-full h-[45px] bg-[#3E3E3D] rounded-sm relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
                      <div className="w-4 h-4 rounded-full border border-white/10 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FAF7F2]/50 animate-pulse" />
                      </div>
                    </div>
                    
                    {/* Frame labels */}
                    <div className="flex justify-between items-center text-white/50 text-[3.2px] font-sans tracking-wide mt-1">
                      <span>PROJECT 01: SILENCE</span>
                      <span className="text-white">SHADOWS & DUST</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center border-t border-[#1F1F1F]/10 pt-1.5 text-[3.8px] font-sans tracking-widest text-[#1F1F1F]/50 z-10">
              <span>VISUAL POST-PRODUCTION</span>
              <span>SCROLL TO DISCOVER</span>
            </div>
          </div>
        );
      case "Business Websites":
        return (
          <div className="w-full h-full bg-[#070C1E] text-zinc-300 text-[6.8px] overflow-hidden flex flex-col justify-between p-3 select-none font-sans relative">
            {/* Soft steel-blue geometric lighting */}
            <div className="absolute -top-12 -left-12 w-[80px] h-[80px] bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-[80px] h-[80px] bg-cyan-600/10 rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center border-b border-white/5 pb-1 shrink-0 z-10">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-sm shadow-md shadow-blue-500/20" />
                <span className="font-extrabold text-[5.8px] tracking-wider text-white">APEX CAPITAL</span>
              </div>
              <div className="flex gap-3 text-zinc-400 text-[4px] uppercase tracking-wider font-semibold">
                <span className="text-blue-400">FINTECH</span>
                <span className="hover:text-white transition-colors">COMPLIANCE</span>
                <span className="hover:text-white transition-colors">API</span>
              </div>
            </div>

            {/* Fintech Overview Page Content */}
            <div className="flex-grow grid grid-cols-12 gap-2.5 items-center py-2.5 z-10">
              {/* Left Column: Heading and value props */}
              <div className="col-span-6 space-y-1.5 text-left">
                <span className="text-[3.8px] text-blue-400 font-bold uppercase tracking-widest block font-mono">INTEGRATED LIQUIDITY</span>
                <h4 className="font-bold text-[8.5px] text-white leading-tight uppercase tracking-tight">
                  Institutional Yield <br />& Asset Scaling
                </h4>
                <p className="text-[3.8px] text-zinc-400 leading-relaxed max-w-[120px]">
                  Real-time clearing nodes, compliant ledger tracking, and instant capital settlement.
                </p>
                <div className="flex gap-1.5 pt-0.5">
                  <span className="show-pointer px-2 py-0.5 bg-blue-600 text-white font-bold rounded-sm shadow-lg shadow-blue-600/20">GET AUDIT</span>
                  <span className="show-pointer px-2 py-0.5 bg-white/5 border border-white/10 hover:border-white/20 rounded-sm text-zinc-400 hover:text-white">API INTEGRATIONS</span>
                </div>
              </div>

              {/* Right Column: Dynamic Yield Glass Card */}
              <div className="col-span-6">
                <div className="bg-white/[0.03] border border-white/10 p-2 rounded-lg space-y-1.5 backdrop-blur-md shadow-2xl relative">
                  {/* Subtle top indicator */}
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  
                  <div className="text-left">
                    <span className="text-zinc-500 text-[3.2px] uppercase font-mono block">SYSTEM ASSETS (USD)</span>
                    <span className="font-mono font-bold text-[8.5px] text-white tracking-tight">$843,920.00</span>
                  </div>

                  {/* SVG Sparkline Graph */}
                  <div className="h-[20px] w-full mt-1.5 relative overflow-hidden flex items-end">
                    <svg className="w-full h-full stroke-cyan-400 fill-cyan-400/10" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path d="M0,25 Q15,10 30,18 T60,5 T90,12 L100,8 L100,30 L0,30 Z" strokeWidth="1.5" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.05)" strokeDasharray="2,2" />
                    </svg>
                  </div>

                  {/* Growth Metrics */}
                  <div className="flex justify-between items-center text-[3.5px] pt-1 border-t border-white/5 font-mono">
                    <span className="text-zinc-500">AVG YIELD</span>
                    <span className="text-green-400 font-bold">+12.4% APR</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Status Info */}
            <div className="flex justify-between items-center border-t border-white/5 pt-1.5 shrink-0 text-[3.5px] text-zinc-500 font-mono">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-2.5 h-2.5 text-green-500" />
                SECURE ENDPOINT CERTIFIED // TLS 1.3
              </span>
              <span>LEDGER STABLE</span>
            </div>
          </div>
        );
      case "E-Commerce Stores":
        return (
          <div className="w-full h-full bg-[#000000] text-white text-[7px] overflow-hidden flex flex-col justify-between p-3 select-none relative font-serif">
            {/* Delicate luxury gold grid backdrop */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            <div className="absolute top-[50%] left-[25%] -translate-y-1/2 w-[100px] h-[100px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-1.5 z-10 shrink-0 font-sans tracking-[0.2em] text-[#D4AF37]">
              <span className="font-extrabold text-[6.5px] uppercase">KRONOS BRAND ®</span>
              <div className="flex items-center gap-2 text-white text-[3.8px] tracking-[0.1em]">
                <span className="hover:text-[#D4AF37] transition-colors">COLLECTIONS</span>
                <span className="hover:text-[#D4AF37] transition-colors">ABOUT</span>
                <span className="px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] font-bold text-[3.2px] rounded-sm flex items-center gap-1">
                  <ShoppingBag className="w-2.5 h-2.5 shrink-0" />
                  <span>BAG (2)</span>
                </span>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex-grow grid grid-cols-12 gap-3.5 items-center py-2 z-10">
              {/* Left Column: Watch Product Mock Box */}
              <div className="col-span-5 flex justify-center">
                <div className="relative w-[70px] aspect-[1/1] bg-gradient-to-tr from-[#151515] to-black border border-[#D4AF37]/20 p-1.5 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.1)] flex items-center justify-center">
                  <div className="absolute inset-0.5 border border-white/5 rounded-full" />
                  
                  {/* Detailed Watch Dial Mockup */}
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37]/10 flex items-center justify-center relative">
                    <div className="absolute inset-1 border border-[#D4AF37]/5 rounded-full" />
                    
                    {/* Hour Marks */}
                    <div className="absolute inset-0 flex flex-col justify-between py-0.5 items-center text-[3px] text-[#D4AF37]/40 font-mono">
                      <span>XII</span>
                      <span>VI</span>
                    </div>
                    
                    {/* Watch Hands */}
                    <div className="w-4 h-[1.5px] bg-[#D4AF37] origin-left rotate-45 rounded-full shadow" />
                    <div className="w-6 h-[0.8px] bg-white origin-left -rotate-30 rounded-full shadow" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] z-10 border border-black" />
                  </div>
                </div>
              </div>

              {/* Right Column: Product Detail & Customizer */}
              <div className="col-span-7 text-left space-y-1.5 font-sans">
                <div>
                  <span className="text-[3.2px] text-[#D4AF37] tracking-[0.2em] font-mono uppercase block">SERIES IV AUTOMATIC</span>
                  <h4 className="font-serif text-[11px] font-bold leading-tight uppercase text-white tracking-tight">KRONOS CARBON</h4>
                </div>
                
                <p className="text-[3.8px] text-zinc-400 leading-relaxed font-light font-sans max-w-[130px]">
                  Carbon case with handcrafted gold escapement mechanics, leather band, and power meter.
                </p>

                {/* Color Customize selectors */}
                <div className="flex gap-1 items-center pt-0.5">
                  <span className="text-[3.2px] text-zinc-500 uppercase tracking-wider block mr-1 font-mono">CASE:</span>
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] border border-white/30 cursor-pointer shadow-sm" />
                  <span className="w-2 h-2 rounded-full bg-zinc-800 cursor-pointer hover:border-white/30" />
                  <span className="w-2 h-2 rounded-full bg-zinc-400 cursor-pointer hover:border-white/30" />
                </div>

                <div className="flex items-baseline gap-2 pt-0.5">
                  <span className="text-[9px] font-bold text-white font-mono">$1,850.00</span>
                  <span className="text-[3.8px] text-zinc-600 line-through font-mono">$3,700.00</span>
                </div>

                <div className="pt-0.5">
                  <span className="show-pointer w-full py-1 bg-[#D4AF37] text-black text-[3.8px] font-black tracking-widest rounded-sm flex items-center justify-center hover:bg-[#b8952d] transition-colors">
                    ACQUIRE PIECE
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Promo Banner */}
            <div className="w-full py-0.8 bg-[#D4AF37]/5 border border-[#D4AF37]/15 rounded-sm flex items-center justify-between px-2 z-10 shrink-0 font-sans text-[3.5px]">
              <span className="font-semibold text-zinc-500">NO. 042 / 100 EXCLUSIVES</span>
              <span className="font-extrabold text-[#D4AF37]">FREE GLOBAL EXPRESS SHIPPING</span>
            </div>
          </div>
        );
      case "SaaS Platforms":
        return (
          <div className="w-full h-full bg-[#0B0D14] text-zinc-300 text-[6.5px] overflow-hidden flex select-none font-sans relative">
            {/* Left Narrow Sidebar Nav */}
            <div className="w-[32px] border-r border-white/5 bg-black/40 flex flex-col items-center py-2 justify-between h-full z-10 shrink-0">
              <div className="flex flex-col gap-3 items-center">
                {/* Logo icon */}
                <div className="w-4 h-4 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <Cpu className="w-2.5 h-2.5 text-emerald-400" />
                </div>
                
                {/* Items */}
                <div className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Layers className="w-2.5 h-2.5" />
                </div>
                <div className="text-zinc-500 hover:text-emerald-400 transition-colors">
                  <Terminal className="w-2.5 h-2.5" />
                </div>
                <div className="text-zinc-500 hover:text-emerald-400 transition-colors">
                  <BarChart3 className="w-2.5 h-2.5" />
                </div>
              </div>

              <div className="text-zinc-500 hover:text-emerald-400">
                <Settings className="w-2.5 h-2.5" />
              </div>
            </div>

            {/* Main console content */}
            <div className="flex-grow p-2.5 flex flex-col justify-between h-full z-10">
              {/* Header metrics */}
              <div className="flex justify-between items-center border-b border-white/5 pb-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white uppercase tracking-wider text-[4.8px]">AETHER NODE DIRECTORY</span>
                </div>
                <span className="px-1.5 py-0.2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-sm text-[3.2px] flex items-center gap-0.5 font-mono">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" />
                  SHARD ACTIVE
                </span>
              </div>

              {/* Main Workspace Area: Split Screen */}
              <div className="flex-grow grid grid-cols-12 gap-2 my-1.5 items-stretch">
                {/* Left Panel: Prompt Output Shell */}
                <div className="col-span-7 bg-black/40 border border-white/5 p-1.5 rounded-sm flex flex-col justify-between font-mono">
                  <div className="space-y-0.8 text-left text-zinc-500 text-[3.2px]">
                    <div>user@aether-node:~$ <span className="text-white font-semibold">prompt --optimize --cluster</span></div>
                    <div className="text-emerald-400/90">&gt;&gt; Optimization trigger received.</div>
                    <div>&gt;&gt; Analyzing database load metrics... [OK]</div>
                    <div>&gt;&gt; Clustering shards 0A and 0B... [OK]</div>
                    <div className="text-white">&gt;&gt; Process status: Success. Nodes synced.</div>
                  </div>
                  
                  {/* Fake Console prompt line */}
                  <div className="flex items-center gap-1 border-t border-white/5 pt-1 mt-1 text-[3.2px] text-zinc-600">
                    <span>$</span>
                    <span className="text-zinc-400 animate-pulse font-bold">query active_clusters _</span>
                  </div>
                </div>

                {/* Right Panel: Radial Gauge Widget & Resource Cards */}
                <div className="col-span-5 flex flex-col gap-1.5 justify-between">
                  {/* Gauge Card */}
                  <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded-sm flex items-center gap-2 justify-between">
                    <div className="text-left">
                      <span className="text-zinc-500 text-[3.2px] uppercase block font-mono">SHARD MEMORY</span>
                      <span className="font-bold text-white text-[5.8px] font-mono">82.4 GB</span>
                      <span className="text-emerald-400 text-[2.8px] font-mono block mt-0.2">CAPACITY SECURE</span>
                    </div>

                    {/* Simple SVG Circular indicator */}
                    <div className="w-[18px] h-[18px] relative flex items-center justify-center shrink-0">
                      <svg className="w-full h-full rotate-[-90deg]">
                        <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" fill="none" />
                        <circle cx="9" cy="9" r="7" stroke="#10b981" strokeWidth="1.5" fill="none" strokeDasharray="44" strokeDashoffset="12" />
                      </svg>
                      <span className="absolute text-[3px] text-white font-mono font-bold">72%</span>
                    </div>
                  </div>

                  {/* Static Card */}
                  <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded-sm text-left">
                    <span className="text-zinc-500 text-[3.2px] uppercase block font-mono">NETWORK LATENCY</span>
                    <span className="font-bold text-white text-[5.8px] font-mono text-cyan-400">0.94 MS</span>
                    <span className="text-zinc-500 text-[2.8px] block font-mono">TARGET: CLOUDLESS ROUTING</span>
                  </div>
                </div>
              </div>

              {/* Bottom footer bar */}
              <div className="flex justify-between items-center text-[3.2px] text-zinc-500 border-t border-white/5 pt-1 shrink-0 font-mono">
                <span>© AETHER CORP SYSTEMS v4.2</span>
                <span className="text-emerald-400 uppercase">Status: Optimal Node Flow</span>
              </div>
            </div>
          </div>
        );
      case "Custom Web Applications":
        return (
          <div className="w-full h-full bg-[#0D0E12] text-zinc-300 text-[6.5px] overflow-hidden flex flex-col justify-between p-2.5 select-none font-sans relative">
            {/* App Top Toolbar */}
            <div className="flex justify-between items-center border-b border-white/5 pb-1 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded bg-red-500" />
                <span className="font-extrabold text-[5.2px] text-white tracking-widest uppercase">MONTAGE STUDIO PRO</span>
              </div>
              <div className="flex items-center gap-2 text-[3.5px] font-mono text-zinc-500">
                <span className="text-white bg-white/5 border border-white/10 px-1 rounded-sm">timeline_01.pr</span>
                <span>4K_RENDER_ENG_V2</span>
              </div>
            </div>

            {/* Main Application Area: Screen Canvas & properties */}
            <div className="flex-grow grid grid-cols-12 gap-2 my-1.5 items-stretch min-h-0">
              {/* Left Column: Canvas Preview Window */}
              <div className="col-span-7 bg-black border border-white/5 rounded-sm relative flex flex-col justify-between overflow-hidden">
                <div className="absolute top-1 left-1.5 px-1 py-0.2 bg-black/60 border border-white/10 rounded-sm text-[3.2px] text-zinc-400 font-mono">
                  PROGRAM VIEW
                </div>
                
                {/* Simulated Canvas Image / Waveform preview */}
                <div className="flex-grow flex items-center justify-center relative">
                  <div className="w-6 h-6 rounded-full bg-red-600/20 border border-red-500 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 text-red-500" />
                  </div>
                  <div className="absolute bottom-1 right-1.5 text-[3.2px] font-mono text-zinc-500">
                    23.976 FPS // 3840x2160
                  </div>
                </div>

                {/* Canvas bottom timeline reader */}
                <div className="bg-[#15161B] border-t border-white/5 py-0.5 px-2 flex justify-between items-center text-[3.5px] font-mono text-zinc-400 shrink-0">
                  <div className="flex gap-2">
                    <Play className="w-2 h-2" />
                    <Pause className="w-2 h-2" />
                  </div>
                  <span className="text-red-400 font-bold">00:04:12:18 / 00:12:00:00</span>
                </div>
              </div>

              {/* Right Column: Layer/Properties Inspector Panel */}
              <div className="col-span-5 bg-white/[0.02] border border-white/5 p-1.5 rounded-sm flex flex-col justify-between text-left">
                <div className="space-y-1.5">
                  <span className="text-zinc-500 text-[3.2px] uppercase block tracking-wider font-bold">CLIP PROPERTIES</span>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center bg-black/30 border border-white/5 p-1 rounded-sm">
                      <span className="text-zinc-400 font-mono">Scale:</span>
                      <span className="text-white font-mono">100.0%</span>
                    </div>
                    <div className="flex justify-between items-center bg-black/30 border border-white/5 p-1 rounded-sm">
                      <span className="text-zinc-400 font-mono">Opacity:</span>
                      <span className="text-white font-mono">92%</span>
                    </div>
                    <div className="flex justify-between items-center bg-black/30 border border-white/5 p-1 rounded-sm">
                      <span className="text-zinc-400 font-mono">Color Grade:</span>
                      <span className="text-red-400 font-mono">LUT_AURA_1</span>
                    </div>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="pt-1.5 border-t border-white/5 flex gap-1 font-mono">
                  <span className="show-pointer w-full py-0.8 bg-red-600 text-white font-bold rounded-sm text-[3.2px] text-center hover:bg-red-500">EXPORTS CLIP</span>
                  <span className="show-pointer w-full py-0.8 bg-white/5 border border-white/10 text-zinc-400 rounded-sm text-[3.2px] text-center hover:text-white">LAYERS</span>
                </div>
              </div>
            </div>

            {/* Application Bottom: Editor Track Timeline */}
            <div className="bg-[#15161B] border border-white/5 p-1.5 rounded-sm shrink-0 flex flex-col gap-1 relative">
              {/* Playhead vertical line representation */}
              <div className="absolute top-0 bottom-0 left-[42%] w-[1.5px] bg-red-500 z-10 shadow shadow-red-500/50">
                <div className="absolute -top-0.5 -left-1 w-2.5 h-1 bg-red-500 rounded-sm" />
              </div>

              {/* Track 1: Video */}
              <div className="flex items-center gap-1.5">
                <span className="w-10 font-bold text-zinc-500 text-right uppercase text-[3.2px] font-mono">Video V1</span>
                <div className="flex-grow grid grid-cols-12 gap-1.5 h-3 bg-black/40 border border-white/5 rounded-sm p-0.5 relative overflow-hidden">
                  <div className="col-span-4 bg-blue-600/40 border border-blue-500/30 rounded-sm text-center text-white/70 font-mono text-[3px] py-0.2 overflow-hidden truncate">clip_001.mov</div>
                  <div className="col-span-5 bg-blue-500/50 border border-blue-400/40 rounded-sm text-center text-white/90 font-mono text-[3px] py-0.2 overflow-hidden truncate">clip_002_main.mov</div>
                  <div className="col-span-3 bg-zinc-700/30 border border-zinc-600/20 rounded-sm text-center text-zinc-500 font-mono text-[3px] py-0.2 overflow-hidden">empty</div>
                </div>
              </div>

              {/* Track 2: Audio */}
              <div className="flex items-center gap-1.5">
                <span className="w-10 font-bold text-zinc-500 text-right uppercase text-[3.2px] font-mono">Audio A1</span>
                <div className="flex-grow grid grid-cols-12 gap-1.5 h-3 bg-black/40 border border-white/5 rounded-sm p-0.5 relative overflow-hidden">
                  <div className="col-span-4 bg-green-600/30 border border-green-500/20 rounded-sm flex items-center justify-center px-1">
                    {/* Simulated Waveform paths */}
                    <svg className="w-full h-full stroke-green-400" viewBox="0 0 40 10" preserveAspectRatio="none">
                      <path d="M0,5 L5,2 L10,8 L15,3 L20,7 L25,1 L30,6 L35,4 L40,5" strokeWidth="1" fill="none" />
                    </svg>
                  </div>
                  <div className="col-span-8 bg-green-500/40 border border-green-400/30 rounded-sm flex items-center justify-center px-1">
                    <svg className="w-full h-full stroke-green-300" viewBox="0 0 80 10" preserveAspectRatio="none">
                      <path d="M0,5 L8,2 L16,8 L24,1 L32,9 L40,3 L48,7 L56,1 L64,8 L72,4 L80,5" strokeWidth="1" fill="none" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const handleCardClick = (project: WebProject) => {
    if (project.liveUrl) {
      window.open(project.liveUrl, "_blank");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 backdrop-blur-2xl p-4 md:p-8 overflow-hidden select-none">
        {/* Glow Highlights in background */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gold/5 blur-[130px] pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none -z-10" />

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full border border-white/10 bg-white/5 hover:border-gold/40 hover:bg-white/10 text-zinc-400 hover:text-white transition-all duration-300 z-50 interactive-hover show-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 pointer-events-none" />
        </button>

        {/* Main Content Area */}
        <div className="w-full max-w-6xl flex flex-col items-center justify-center gap-8 md:gap-12 z-10">
          
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-6 h-[1px] bg-gold" />
              <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-gold">
                WEB DEVELOPMENT
              </span>
              <div className="w-6 h-[1px] bg-gold" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
              Website Creation <span className="font-serif-italic text-gold italic lowercase">showcase</span>
            </h2>
          </div>

          {/* Grid Layout for Desktop, Flex for Mobile */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
            
            {/* Left: 3D Stacked Deck Column (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center w-full relative min-h-[300px] md:min-h-[420px]">
              <div className="relative w-full aspect-[4/3] max-w-[480px] h-[250px] sm:h-[300px] md:h-[360px]">
                {WEB_PROJECTS.map((project, idx) => {
                  const relativeIndex = (idx - activeIndex + WEB_PROJECTS.length) % WEB_PROJECTS.length;
                  const isTop = relativeIndex === 0;
                  const isLastActive = idx === prevActiveIndex && relativeIndex === WEB_PROJECTS.length - 1;

                  // 3D stacked offsets calculations
                  const scale = 1 - relativeIndex * 0.055;
                  const yOffset = relativeIndex * 18;
                  const opacity = 1 - relativeIndex * 0.35;
                  const blurAmount = relativeIndex * 1.5;

                  return (
                    <motion.div
                      key={project.id}
                      style={{
                        zIndex: WEB_PROJECTS.length - relativeIndex,
                        originX: 0.5,
                        originY: 1,
                      }}
                      animate={{
                        scale: isLastActive ? [0.95, 0.82, 0.78] : scale,
                        y: isLastActive ? [0, 8, yOffset] : yOffset,
                        x: isLastActive ? [0, -320, 0] : 0,
                        opacity: isLastActive ? [0.8, 0.4, 0] : opacity,
                        filter: `blur(${isLastActive ? 3 : blurAmount}px)`,
                        pointerEvents: isTop ? "auto" : "none",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                      }}
                      drag={isTop ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={handleDragEnd}
                      onClick={() => isTop && handleCardClick(project)}
                      className={`absolute inset-0 w-full h-full rounded-2xl border border-white/10 dark:border-white/10 bg-zinc-950/90 shadow-2xl flex flex-col overflow-hidden group/card ${
                        isTop && project.liveUrl ? "cursor-pointer" : isTop ? "cursor-grab active:cursor-grabbing" : ""
                      }`}
                    >
                      {/* Browser Mockup Top Bar Header */}
                      <div className="w-full bg-[#0a0b10] border-b border-white/5 py-2 px-4 flex items-center gap-1.5 select-none shrink-0 z-20">
                        {/* Browser Window Control dots */}
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
                        
                        {/* URL Search bar Mockup */}
                        <div className="flex-grow mx-4 bg-[#111218] border border-white/5 rounded px-2.5 py-0.5 text-[7px] text-zinc-500 font-mono flex items-center justify-between select-none">
                          <div className="flex items-center gap-1">
                            <span className="text-zinc-600 text-[6.5px]">https://</span>
                            <span>
                              {project.liveUrl 
                                ? new URL(project.liveUrl).hostname
                                : `bikram.design/${project.category.toLowerCase().replace(" ", "-")}`}
                            </span>
                          </div>
                          <span className="text-[6.5px] text-zinc-600 uppercase">SECURE</span>
                        </div>
                      </div>

                      {/* Main Live Web/Image preview container */}
                      <div className="flex-grow w-full overflow-hidden relative bg-neutral-950 z-10">
                        {renderBrowserMockup(project)}
                        
                        {/* Soft black overlay vignette */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                        {/* Top Card Link click hint */}
                        {isTop && project.liveUrl && (
                          <div className="absolute top-4 right-4 p-2 bg-black/60 border border-white/15 rounded-full backdrop-blur z-20 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                            <ArrowUpRight className="w-4 h-4 text-gold" />
                          </div>
                        )}
                      </div>

                      {/* Card Bottom Meta Label */}
                      <div className="w-full p-4 shrink-0 bg-zinc-950 border-t border-white/5 flex justify-between items-center z-15 select-none">
                        <div>
                          <span className="text-[8px] font-mono tracking-widest text-gold uppercase block mb-0.5">
                            PROJECT PREVIEW
                          </span>
                          <h4 className="font-heading text-sm font-bold uppercase tracking-tight text-white">
                            {project.title}
                          </h4>
                        </div>
                        <div className="px-2.5 py-0.5 bg-white/5 border border-white/5 rounded-full">
                          <span className="text-[8px] font-mono uppercase text-zinc-400">
                            {project.category}
                          </span>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>

              {/* Slider Dots */}
              <div className="mt-8 flex flex-col items-center gap-4 select-none">
                <div className="flex gap-2.5">
                  {WEB_PROJECTS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setPrevActiveIndex(activeIndex);
                        setActiveIndex(idx);
                      }}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 interactive-hover show-pointer ${
                        activeIndex === idx
                          ? "bg-gold w-7 shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                          : "bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <div className="text-zinc-500 text-[9px] tracking-widest uppercase font-semibold">
                  SWIPE OR DRAG CARD TO SHUFFLE DECK
                </div>
              </div>

            </div>

            {/* Right: Description & Specs Column (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col justify-center text-left w-full h-full lg:pl-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-gold uppercase block mb-1">
                      WEBSITE CATEGORY
                    </span>
                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-tight leading-none">
                      {WEB_PROJECTS[activeIndex].title}
                    </h3>
                  </div>

                  <p className="font-body text-zinc-400 text-sm md:text-base leading-relaxed tracking-wide">
                    {WEB_PROJECTS[activeIndex].description}
                  </p>

                  {/* Key Features Checkmarks */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[9px] font-mono tracking-widest text-gold uppercase block">
                      KEY ARCHITECTURAL FEATURES
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {WEB_PROJECTS[activeIndex].features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-zinc-300 text-xs">
                          <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Redirect Trigger / Status */}
                  <div className="pt-4 border-t border-white/10">
                    {WEB_PROJECTS[activeIndex].liveUrl ? (
                      <a
                        href={WEB_PROJECTS[activeIndex].liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="show-pointer inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gold hover:text-white transition-colors group"
                      >
                        <span>VIEW EXAMPLE PAGE</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <span className="text-[9px] font-mono tracking-wider text-zinc-600 block uppercase">
                        PREVIEW SHOWCASING BUILT-IN DEMO HOMEPAGE UI/UX MOCKUP
                      </span>
                    )}
                  </div>

                  {/* Manual Controls Buttons */}
                  <div className="pt-4 flex gap-4">
                    <button
                      onClick={handlePrev}
                      className="show-pointer group p-3.5 rounded-full border border-white/5 bg-white/2 hover:border-gold/40 hover:bg-white/5 transition-all duration-300"
                      aria-label="Previous card"
                    >
                      <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-gold transition-colors" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="show-pointer group p-3.5 rounded-full border border-white/5 bg-white/2 hover:border-gold/40 hover:bg-white/5 transition-all duration-300"
                      aria-label="Next card"
                    >
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-gold transition-colors" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </AnimatePresence>
  );
};
