import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    setIsAnimating(true);
    toggleTheme();
  };

  return (
    <div
      onClick={handleToggle}
      className="theme-toggle-switch show-pointer relative w-[72px] h-[38px] rounded-full p-[2px] bg-card-bg/40 border border-card-border backdrop-blur-md flex items-center cursor-pointer select-none shadow-[0_2px_8px_rgba(0,0,0,0.1)] hover:bg-card-bg/60 transition-colors duration-300"
    >
      {/* Glassmorphic Liquid Morphing Sliding Knob */}
      <motion.div
        animate={{
          x: theme === "light" ? 2 : 36,
          width: isAnimating ? 46 : 32,
          borderRadius: isAnimating ? "14px" : "9999px",
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 24,
        }}
        onAnimationComplete={() => setIsAnimating(false)}
        className="absolute top-[2px] h-[32px] bg-white/20 border border-white/35 backdrop-blur-xl shadow-[inset_0_1px_3px_rgba(255,255,255,0.45),0_4px_14px_rgba(0,0,0,0.25)] flex items-center justify-center pointer-events-none"
      >
        {/* Rotating Micro-Icons Inside the Glass Knob */}
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div
            initial={false}
            animate={{
              opacity: theme === "light" ? 1 : 0,
              rotate: theme === "light" ? 0 : -110,
              scale: theme === "light" ? 1 : 0.5,
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute text-gold flex items-center justify-center"
          >
            <Sun className="w-3.5 h-3.5 fill-gold/15" />
          </motion.div>
          
          <motion.div
            initial={false}
            animate={{
              opacity: theme === "dark" ? 1 : 0,
              rotate: theme === "dark" ? 0 : 110,
              scale: theme === "dark" ? 1 : 0.5,
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute text-cyan-glow flex items-center justify-center"
          >
            <Moon className="w-3.5 h-3.5 fill-cyan-glow/15" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
