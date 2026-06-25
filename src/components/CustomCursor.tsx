import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export const CustomCursor: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInHero, setIsInHero] = useState(true);
  const [isNearTop, setIsNearTop] = useState(false);
  const [isOverToggle, setIsOverToggle] = useState(false);

  // Position of the mouse
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for the trailing glass orb
  const springConfig = { damping: 30, stiffness: 120, mass: 0.8 };
  const trailX = useSpring(mouseX, springConfig);
  const trailY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsNearTop(e.clientY < 90);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleScroll = () => {
      // Hide the default cursor dot when in the Hero section
      // since the Hero section renders the custom magnifying lens cursor
      setIsInHero(window.scrollY < window.innerHeight * 0.95);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Hide custom cursor completely over the theme toggle or any element overriding with show-pointer
      const isThemeToggle = target.closest(".theme-toggle-switch") !== null;
      const isPointerOverride = target.closest(".show-pointer") !== null;
      setIsOverToggle(isThemeToggle || isPointerOverride);

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") !== null ||
        target.closest("button") !== null ||
        target.closest('[role="button"]') !== null ||
        target.classList.contains("interactive-hover");

      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("scroll", handleScroll);

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible || isOverToggle) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {isInHero && !isNearTop ? (
        /* Glass lens cursor shown when in Hero section & Navbar */
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className={`absolute rounded-full border backdrop-blur-[0.5px] transition-colors duration-500
            ${isLight 
              ? "border-black/10 bg-gradient-to-br from-black/3 to-transparent shadow-[inset_0_0_12px_rgba(0,0,0,0.03),0_12px_40px_rgba(0,0,0,0.1)]" 
              : "border-white/20 bg-gradient-to-br from-white/5 to-transparent shadow-[inset_0_0_12px_rgba(255,255,255,0.1),0_12px_40px_rgba(0,0,0,0.6)]"
            }`}
          animate={{
            width: 130,
            height: 130,
          }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
        />
      ) : (
        /* Standard custom cursor for other sections */
        <>
          {/* Trailing glass sphere orb */}
          <motion.div
            style={{
              x: trailX,
              y: trailY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              width: isHovered ? 80 : 48,
              height: isHovered ? 80 : 48,
              backgroundColor: isHovered
                ? "rgba(0, 242, 254, 0.12)"
                : isLight
                ? "rgba(0, 0, 0, 0.02)"
                : "rgba(255, 255, 255, 0.03)",
              borderColor: isHovered
                ? "rgba(0, 242, 254, 0.4)"
                : isLight
                ? "rgba(0, 0, 0, 0.12)"
                : "rgba(255, 255, 255, 0.15)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`absolute rounded-full border backdrop-blur-[2px] transition-shadow duration-500 flex items-center justify-center
              ${isLight ? "shadow-[0_4px_12px_rgba(0,0,0,0.06)]" : "shadow-[0_4px_12px_rgba(0,0,0,0.3)]"}`}
          >
            {isHovered ? (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[10px] font-mono text-cyan-glow tracking-widest font-extrabold"
              >
                VIEW
              </motion.span>
            ) : (
              <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${isLight ? "bg-black/30" : "bg-white/40"}`} />
            )}
          </motion.div>

          {/* Precise pointer dot */}
          <motion.div
            style={{
              x: mouseX,
              y: mouseY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="absolute w-2 h-2 bg-white rounded-full mix-blend-difference"
          />
        </>
      )}
    </div>
  );
};

