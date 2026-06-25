import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  role: string;
  year: string;
}

const ALL_PROJECTS: Project[] = PORTFOLIO_CONFIG.projects;

const CATEGORIES = ["All", "Branding", "Mobile Design", "UX/UI", "Web Design", "Illustrations"];

export const Showcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [width, setWidth] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const innerCarouselRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === selectedCategory);

  // Calculate carousel constraints
  const updateConstraints = () => {
    if (carouselRef.current && innerCarouselRef.current) {
      const scrollWidth = innerCarouselRef.current.scrollWidth;
      const clientWidth = carouselRef.current.clientWidth;
      setWidth(Math.max(0, scrollWidth - clientWidth + 40)); // padding offset
    }
  };

  useEffect(() => {
    updateConstraints();
    window.addEventListener("resize", updateConstraints);
    return () => window.removeEventListener("resize", updateConstraints);
  }, [filteredProjects]);

  const slideLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -350, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 350, behavior: "smooth" });
    }
  };

  return (
    <section id="portfolio" className="relative py-24 md:py-32 px-6 md:px-12 bg-transparent overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-[40%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-gold">
                CREATIVE SHOWCASE
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white"
            >
              SELECTED <span className="font-serif-italic text-gold italic lowercase">creations</span>
            </motion.h2>
          </div>

          {/* Nav buttons for slider */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <button
              onClick={slideLeft}
              className="group p-4 rounded-full border border-white/5 bg-white/2 hover:border-gold/40 hover:bg-white/5 transition-all duration-300 interactive-hover"
              aria-label="Slide left"
            >
              <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-gold transition-colors" />
            </button>
            <button
              onClick={slideRight}
              className="group p-4 rounded-full border border-white/5 bg-white/2 hover:border-gold/40 hover:bg-white/5 transition-all duration-300 interactive-hover"
              aria-label="Slide right"
            >
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-gold transition-colors" />
            </button>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 md:gap-4 mb-12 border-b border-white/5 pb-6"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                selectedCategory === category
                  ? "bg-gold border-gold text-black shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                  : "bg-white/2 border-white/5 text-zinc-400 hover:text-white hover:border-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Project Carousel Wrapper */}
        <div
          ref={carouselRef}
          className="overflow-x-auto scrollbar-hide flex gap-8 pb-10 cursor-grab active:cursor-grabbing snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          <motion.div
            ref={innerCarouselRef}
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            whileTap={{ cursor: "grabbing" }}
            className="flex gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="w-[280px] sm:w-[350px] md:w-[420px] shrink-0 snap-center"
                >
                  {/* Image Card Container */}
                  <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass-card mb-6">
                    {/* Dark gradient shadow inside */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent z-10 transition-opacity duration-500" />

                    {/* Image Element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      draggable="false"
                    />

                    {/* Hover Glow Highlight */}
                    <div className="absolute inset-0 bg-cyan- glow opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-20 pointer-events-none" />

                    {/* View project arrow */}
                    <div className="absolute top-6 right-6 p-3 rounded-full bg-black/40 border border-white/10 backdrop-blur-md z-20 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5 text-cyan-glow" />
                    </div>

                    {/* Category Overlay Tag */}
                    <div className="absolute top-6 left-6 px-3 py-1 bg-black/45 border border-white/5 backdrop-blur-md rounded-full z-20">
                      <span className="text-[9px] font-semibold tracking-widest uppercase text-zinc-400">
                        {project.category}
                      </span>
                    </div>

                    {/* Bottom Metadata Info inside card */}
                    <div className="absolute bottom-6 left-6 right-6 z-20">
                      <span className="text-[10px] font-mono tracking-widest text-gold block mb-1">
                        ROLE: {project.role}
                      </span>
                      <h3 className="font-heading text-xl md:text-2xl font-bold uppercase tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* External Info Under Card (Visible always) */}
                  <div className="flex justify-between items-center px-2">
                    <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                      PROJECT 0{project.id}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-zinc-500">{project.year}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
