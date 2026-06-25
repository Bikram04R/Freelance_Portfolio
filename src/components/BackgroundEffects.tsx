import React from "react";

export const BackgroundEffects: React.FC = () => {
  const numColumns = 10;
  const columns = Array.from({ length: numColumns });

  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden bg-bg-theme">
      {/* Noise Overlay Layer */}
      <div className="noise-overlay" />

      {/* Sliced Parallax Columns (Recognito Background Effect) */}
      <div className="columns-bg-container absolute inset-0 w-full h-full flex pointer-events-none transition-opacity duration-700">
        {columns.map((_, idx) => {
          const leftPercent = (idx * 100) / numColumns;
          return (
            <div
              key={idx}
              className={`column-slice-${idx} absolute top-[-25vh] h-[150vh] border-r border-white/[0.025] overflow-hidden`}
              style={{
                left: `${leftPercent}vw`,
                width: `${100 / numColumns}vw`,
              }}
            >
              <div
                className="absolute inset-0 w-[100vw] h-[150vh]"
                style={{
                  backgroundImage: "url('/orange_glow_wave.png')",
                  backgroundSize: "100vw 150vh",
                  backgroundPositionX: `-${leftPercent}vw`,
                  backgroundPositionY: "center",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Bottom aurora sweep (adjusted hue to orange to blend with new theme) */}
      <div className="absolute bottom-0 left-0 right-0 h-[25vh] bg-gradient-to-t from-orange-500/5 dark:from-orange-950/10 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};
