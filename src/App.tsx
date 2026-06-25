import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import custom design components
import { CustomCursor } from "./components/CustomCursor";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { VideoShowcaseModal } from "./components/VideoShowcaseModal";
import { WebShowcaseModal } from "./components/WebShowcaseModal";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showVideoShowcase, setShowVideoShowcase] = useState(false);
  const [showWebShowcase, setShowWebShowcase] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential easing for premium glide
      infinite: false,
    });

    // Link Lenis to RequestAnimationFrame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync GSAP ScrollTrigger with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      lenis.destroy();
    };
  }, []);

  // GSAP ScrollTrigger animations
  useEffect(() => {
    // 1. Thin Scroll Progress Indicator at top of screen
    gsap.fromTo(
      ".scroll-progress-bar",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      }
    );

    // 2. Parallax effect for decorative circular borders in background
    gsap.to(".hero-circle-1", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // 3. Hero content fade out and slide up parallax on scroll
    gsap.to(".hero-content-wrapper", {
      yPercent: -15,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-content-wrapper",
        start: "top 10%",
        end: "bottom top",
        scrub: true,
      },
    });

    // 4. Background columns displacement (Recognito parallax effect)
    const numColumns = 10;
    for (let i = 0; i < numColumns; i++) {
      const direction = i % 2 === 0 ? -1 : 1;
      const amount = 90 + Math.sin((i / numColumns) * Math.PI) * 50;

      gsap.to(`.column-slice-${i}`, {
        y: direction * amount,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });
    }

    // 5. Scroll up and fade out background columns as user scrolls down
    gsap.to(".columns-bg-container", {
      y: -1000,
      opacity: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
      },
    });


    // Refresh ScrollTrigger to ensure accurate calculations
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative min-h-screen text-text-theme bg-bg-theme selection:bg-cyan-glow/20 selection:text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div className="scroll-progress-bar fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gold via-cyan-glow to-blue-500 origin-left z-[100] pointer-events-none" />

      {/* Global Background Effects */}
      <BackgroundEffects />

      {/* Luxury Pointer follower cursor */}
      <CustomCursor />

      {/* Video Editing Portfolio Showcase Modal */}
      <VideoShowcaseModal isOpen={showVideoShowcase} onClose={() => setShowVideoShowcase(false)} />

      {/* Website Development Showcase Modal */}
      <WebShowcaseModal isOpen={showWebShowcase} onClose={() => setShowWebShowcase(false)} />

      {/* Fixed top Header Navigation */}
      <Navbar />

      {/* Page Sections layout */}
      <main className="relative z-10 flex flex-col">
        {/* Full-screen Hero Section */}
        <Hero />

        {/* Editorial Statement / Profile Section */}
        <About 
          onOpenVideoShowcase={() => setShowVideoShowcase(true)} 
          onOpenWebShowcase={() => setShowWebShowcase(true)} 
        />

        {/* Form contact & footer information */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
