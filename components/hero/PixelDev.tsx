"use client";
import { useState, useCallback, useRef } from "react";


const PIXELS = [
  // D
  { x: 0, y: -3, w: 1, h: 13 }, 
  { x: 0, y: -3, w: 4, h: 1 }, 
  { x: 4, y: -2, w: 1, h: 1 }, 
  { x: 5, y: -1, w: 1, h: 9 }, 
  { x: 4, y: 8, w: 1, h: 1 }, 
  { x: 1, y: 9, w: 3, h: 1 },   
  

  // e
  { x: 7, y: 2, w: 1, h: 5}, 
  { x: 8, y: 4, w: 6, h: 1 }, 
  { x: 8, y: 1, w: 1, h: 1 }, 
  { x: 9, y: 0, w: 3, h: 1 }, 
  { x: 12, y: 1, w: 1, h: 1 }, 
  { x: 13, y: 2, w: 1, h: 2 }, 
  { x: 13, y: 6, w: 1, h: 1 },
  { x: 8, y: 7, w: 1, h: 1 }, 
  { x: 9, y: 8, w: 3, h: 1 }, 
  { x: 12, y: 7, w: 1, h: 1 }, 

  // v 
  { x: 15, y: 0, w: 1, h: 3 },
  { x: 16, y: 3, w: 1, h: 2 },
  { x: 17, y: 5, w: 1, h: 2 },
  { x: 18, y: 7, w: 2, h: 2 },
  { x: 20, y: 5, w: 1, h: 2 },
  { x: 21, y: 3, w: 1, h: 2 },
  { x: 22, y: 0, w: 1, h: 3 }

];

const COLORS = [
  "#FFB366", 
  "#FF7373", 
  "#4D94FF", 
  "#47D147", 
  "#FFD11A", 
  "#B84DFF", 
];

export default function PixelDev() {
  const [activePixels, setActivePixels] = useState<Record<string, string>>({});
  const timeoutsRef = useRef<Record<string, NodeJS.Timeout>>({});

  const handleMouseEnter = useCallback((pixelId: string) => {
    if (timeoutsRef.current[pixelId]) {
      clearTimeout(timeoutsRef.current[pixelId]);
    }

    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];

    setActivePixels((prev) => ({
      ...prev,
      [pixelId]: randomColor
    }));

    timeoutsRef.current[pixelId] = setTimeout(() => {
      setActivePixels((prev) => {
        const newState = { ...prev };
        delete newState[pixelId];
        return newState;
      });
      delete timeoutsRef.current[pixelId];
    }, 2500);
  }, []);

  const GRID_WIDTH = 38;
  const GRID_HEIGHT = 2;

  return (
    <div className="relative inline-block h-[1em] w-[2.5em] ml-2 -translate-y-[0.1em]">
      <svg 
        viewBox={`0 0 ${GRID_WIDTH * 10} ${GRID_HEIGHT * 10}`} 
        className="w-full h-full overflow-visible"
      >
        {PIXELS.map((p, index) => {
          const id = `rect-${index}`;
          const color = activePixels[id] || "#111"; // Default black

          return (
            <rect
              key={id}
              x={p.x * 10}
              y={p.y * 10}
              width={p.w * 10 + 1} // 1px gap for distinct grid feel
              height={p.h * 10 - 1}
              fill={color}
              onMouseEnter={() => handleMouseEnter(id)}
              className="transition-colors duration-200"
              style={{ transitionDuration: activePixels[id] ? '0ms' : '1000ms' }}
            />
          );
        })}
      </svg>
    </div>
  );
}
