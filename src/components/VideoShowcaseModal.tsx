import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Volume2, VolumeX, ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";

interface VideoProject {
  id: number;
  title: string;
  year: string;
  client: string;
  category: string;
  video: string;
  description: string;
}

const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 1,
    title: "Urban Motion Reel",
    year: "2026",
    client: "Aesthetic Wear",
    category: "Video Editing",
    video: "/videos/edit1.mp4",
    description: "A high-impact cinematic montage featuring neon visuals, dynamic speed-ramping, and heavy sound design layers to capture raw urban energy.",
  },
  {
    id: 2,
    title: "Minimalist Brand Showcase",
    year: "2026",
    client: "Lumina Labs",
    category: "Video Editing",
    video: "/videos/edit2.mp4",
    description: "Sleek, product-centric editing with micro-movements, smooth lighting transitions, and modern electronic beats syncing perfectly to product details.",
  },
  {
    id: 3,
    title: "Adventure Documentary Promo",
    year: "2025",
    client: "Apex Expedition",
    category: "Video Editing",
    video: "/videos/edit3.mp4",
    description: "A narrative-driven teaser blending stunning drone cinematography, custom color grades, and atmospheric sound design to inspire adventure.",
  },
  {
    id: 4,
    title: "Commercial Fashion Campaign",
    year: "2026",
    client: "Vogue India",
    category: "Video Editing",
    video: "/videos/edit4.mp4",
    description: "A high-fashion digital editorial showcasing rhythmic editing paces, stylized color tones, split-screen effects, and typographic layouts.",
  },
  {
    id: 5,
    title: "Cyberpunk Cinematic Short",
    year: "2026",
    client: "Neo Tokyo",
    category: "Video Editing",
    video: "/videos/edit5.mp4",
    description: "A futuristic narrative promo featuring heavy synthesizer sound design, visual effects tracking, and high-contrast color styling.",
  },
  {
    id: 6,
    title: "Sports Performance Ad",
    year: "2025",
    client: "Velo Athletics",
    category: "Video Editing",
    video: "/videos/edit6.mp4",
    description: "A fast-paced sports showcase utilizing rapid cuts, customized visual transitions, audio matching, and energetic motivational tracks.",
  },
  {
    id: 7,
    title: "Abstract Visual Art Exhibition",
    year: "2026",
    client: "Gallery Aether",
    category: "Video Editing",
    video: "/videos/edit7.mp4",
    description: "An artistic exhibition video showing seamless transitions of abstract light waves, experimental sound designs, and slow-motion frames.",
  },
  {
    id: 8,
    title: "Luxury Car Reel",
    year: "2026",
    client: "Grand Touring Co.",
    category: "Video Editing",
    video: "/videos/edit8.mp4",
    description: "A premium commercial edit capturing details of high-end vehicle performance, utilizing deep bass sound design, engine growl overlays, and cinematic flares.",
  },
  {
    id: 9,
    title: "Cinematic Travel Vlog Teaser",
    year: "2026",
    client: "Wanderlust Media",
    category: "Video Editing",
    video: "/videos/edit9.mp4",
    description: "A scenic travel promo showcasing rich cultural visuals, seamless speed ramping, whip pans, and immersive ambient nature sounds.",
  }
];

interface VideoShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoShowcaseModal: React.FC<VideoShowcaseModalProps> = ({ isOpen, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevActiveIndex, setPrevActiveIndex] = useState(-1);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [aspectRatios, setAspectRatios] = useState<{ [key: number]: number }>({});
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});

  const handleLoadedMetadata = (id: number, e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.target as HTMLVideoElement;
    if (video.videoWidth && video.videoHeight) {
      const ratio = video.videoWidth / video.videoHeight;
      setAspectRatios((prev) => ({ ...prev, [id]: ratio }));
    }
  };

  const activeRatio = aspectRatios[VIDEO_PROJECTS[activeIndex].id] || 16 / 9;

  // Cycle the deck forward
  const handleNext = () => {
    setIsPlaying(true);
    setPrevActiveIndex(activeIndex);
    setActiveIndex((prev) => (prev + 1) % VIDEO_PROJECTS.length);
  };

  // Cycle the deck backward
  const handlePrev = () => {
    setIsPlaying(true);
    setPrevActiveIndex(activeIndex);
    setActiveIndex((prev) => (prev - 1 + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length);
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

  // Sync video play/pause states based on active index and toggle play state
  useEffect(() => {
    VIDEO_PROJECTS.forEach((project, idx) => {
      const video = videoRefs.current[project.id];
      if (video) {
        if (idx === activeIndex) {
          if (isPlaying) {
            video.play().catch((err) => console.log("Autoplay blocked:", err));
          } else {
            video.pause();
          }
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [activeIndex, isPlaying, isOpen]);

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

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 backdrop-blur-2xl p-4 md:p-8 overflow-hidden select-none">
        {/* Neon Glow Highlights in background */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-950/15 blur-[120px] pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-amber-950/10 blur-[140px] pointer-events-none -z-10" />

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
                CREATIVE REELS
              </span>
              <div className="w-6 h-[1px] bg-gold" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
              Video Editing <span className="font-serif-italic text-gold italic lowercase">showcase</span>
            </h2>
          </div>

          {/* Grid Layout for Desktop, Flex for Mobile */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
            
            {/* Left: 3D Stacked Deck Column (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center w-full relative min-h-[300px] md:min-h-[420px]">
              <div
                className="relative h-[260px] sm:h-[320px] md:h-[380px] max-w-full max-w-[540px] transition-all duration-500 ease-out"
                style={{ aspectRatio: activeRatio }}
              >
                {VIDEO_PROJECTS.map((project, idx) => {
                  const relativeIndex = (idx - activeIndex + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length;
                  const isTop = relativeIndex === 0;
                  const isLastActive = idx === prevActiveIndex && relativeIndex === VIDEO_PROJECTS.length - 1;

                  // 3D stacked offsets calculations
                  const scale = 1 - relativeIndex * 0.055;
                  const yOffset = relativeIndex * 18;
                  const opacity = 1 - relativeIndex * 0.35;
                  const blurAmount = relativeIndex * 1.5;

                  return (
                    <motion.div
                      key={project.id}
                      style={{
                        zIndex: VIDEO_PROJECTS.length - relativeIndex,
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
                      className={`absolute inset-0 w-full h-full rounded-2xl border border-white/10 dark:border-white/10 bg-zinc-950/90 shadow-2xl flex flex-col justify-between overflow-hidden group/card ${
                        isTop ? "cursor-grab active:cursor-grabbing" : ""
                      }`}
                    >
                      {/* Video Autoplay/Mute Container */}
                      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
                        <video
                          ref={(el) => {
                            videoRefs.current[project.id] = el;
                          }}
                          src={project.video}
                          onLoadedMetadata={(e) => handleLoadedMetadata(project.id, e)}
                          loop
                          muted={isMuted}
                          playsInline
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-102"
                        />
                        {/* Soft black vignette overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                      </div>

                      {/* Top Overlay Controls (Only active for Top Card) */}
                      {isTop && (
                        <div className="w-full p-4 flex justify-between items-center z-20">
                          {/* Category Badge */}
                          <div className="px-2.5 py-0.5 bg-black/50 border border-white/5 backdrop-blur-md rounded-full">
                            <span className="text-[8px] font-mono tracking-widest uppercase text-zinc-400">
                              {project.category}
                            </span>
                          </div>

                          {/* Sound Status Indicator */}
                          <button
                            onClick={toggleMute}
                            className="show-pointer p-2 rounded-full bg-black/50 border border-white/10 backdrop-blur-md text-white hover:border-gold transition-colors pointer-events-auto"
                            title={isMuted ? "Unmute sound" : "Mute sound"}
                          >
                            {isMuted ? (
                              <VolumeX className="w-3.5 h-3.5 pointer-events-none" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 pointer-events-none text-gold animate-bounce-subtle" />
                            )}
                          </button>
                        </div>
                      )}

                      {/* Center Overlay Big Play/Pause Button (Only for Top Card) */}
                      {isTop && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <button
                            onClick={togglePlay}
                            className="show-pointer w-14 h-14 rounded-full border border-white/15 bg-black/45 backdrop-blur-lg flex items-center justify-center text-white hover:text-gold hover:border-gold/50 pointer-events-auto opacity-0 group-hover/card:opacity-100 transition-all duration-300 scale-90 group-hover/card:scale-100"
                            title={isPlaying ? "Pause video" : "Play video"}
                          >
                            {isPlaying ? (
                              <Pause className="w-5 h-5 pointer-events-none" />
                            ) : (
                              <Play className="w-5 h-5 pointer-events-none translate-x-0.5" />
                            )}
                          </button>
                        </div>
                      )}

                      {/* Bottom Overlay Label */}
                      <div className="w-full p-4 md:p-6 mt-auto z-10 bg-gradient-to-t from-black/90 to-transparent pt-12">
                        <div className="flex justify-between items-end">
                          <div>
                            <span className="text-[9px] font-mono tracking-widest text-gold block mb-1">
                              CLIENT: {project.client}
                            </span>
                            <h3 className="font-heading text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                              {project.title}
                            </h3>
                          </div>
                          <span className="text-xs font-mono text-zinc-400">
                            [{project.year}]
                          </span>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>

              {/* Slider Dots & Cycle instruction hint */}
              <div className="mt-8 flex flex-col items-center gap-4 select-none">
                <div className="flex gap-2.5">
                  {VIDEO_PROJECTS.map((_, idx) => (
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
                      PROJECT SPECIFICATIONS
                    </span>
                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-tight leading-none">
                      {VIDEO_PROJECTS[activeIndex].title}
                    </h3>
                  </div>

                  <p className="font-body text-zinc-400 text-sm md:text-base leading-relaxed tracking-wide">
                    {VIDEO_PROJECTS[activeIndex].description}
                  </p>

                  <div className="border-t border-white/10 pt-6 grid grid-cols-2 gap-6 text-left">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block mb-1">
                        CLIENT PARTNER
                      </span>
                      <span className="text-sm font-semibold text-white/90">
                        {VIDEO_PROJECTS[activeIndex].client}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block mb-1">
                        YEAR OF CREATION
                      </span>
                      <span className="text-sm font-semibold text-white/90">
                        {VIDEO_PROJECTS[activeIndex].year}
                      </span>
                    </div>
                  </div>

                  {/* Manual Controls Buttons */}
                  <div className="pt-8 flex gap-4">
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
