"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface Shape {
  id: number;
  type: "circle" | "square" | "triangle" | "donut";
  size: number;
  color: string;
  initialX: number;
  initialY: number;
  animateX: number[];
  animateY: number[];
  duration: number;
}

export function BackgroundAnimation() {
  const [shapes, setShapes] = useState<Shape[]>([]);

  useEffect(() => {
    // Generate random shapes on client mount to avoid hydration mismatch
    const colors = ["rgba(254, 127, 45, 0.15)", "rgba(35, 61, 77, 0.12)", "rgba(0, 0, 0, 0.08)"];
    const types: ("circle" | "square" | "triangle" | "donut")[] = ["circle", "square", "triangle", "donut"];
    
    const generated: Shape[] = Array.from({ length: 12 }).map((_, i) => {
      const size = Math.floor(Math.random() * 80) + 40;
      const initialX = Math.floor(Math.random() * 100);
      const initialY = Math.floor(Math.random() * 100);
      
      // Create random floating paths
      const animateX = [
        initialX,
        (initialX + Math.floor(Math.random() * 20) - 10 + 100) % 100,
        (initialX + Math.floor(Math.random() * 20) - 10 + 100) % 100,
        initialX
      ];
      
      const animateY = [
        initialY,
        (initialY + Math.floor(Math.random() * 20) - 10 + 100) % 100,
        (initialY + Math.floor(Math.random() * 20) - 10 + 100) % 100,
        initialY
      ];

      return {
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        size,
        color: colors[Math.floor(Math.random() * colors.length)],
        initialX,
        initialY,
        animateX,
        animateY,
        duration: Math.floor(Math.random() * 25) + 15,
      };
    });

    requestAnimationFrame(() => {
      setShapes(generated);
    });
  }, []);

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none select-none">
      {shapes.map((shape) => {
        const renderShape = () => {
          switch (shape.type) {
            case "circle":
              return (
                <div
                  className="rounded-full border border-black/10"
                  style={{
                    width: shape.size,
                    height: shape.size,
                    backgroundColor: shape.color,
                  }}
                />
              );
            case "square":
              return (
                <div
                  className="border border-black/10"
                  style={{
                    width: shape.size,
                    height: shape.size,
                    backgroundColor: shape.color,
                    transform: "rotate(45deg)",
                  }}
                />
              );
            case "donut":
              return (
                <div
                  className="rounded-full border-4 border-black/10"
                  style={{
                    width: shape.size,
                    height: shape.size,
                    backgroundColor: "transparent",
                    borderColor: shape.color,
                  }}
                />
              );
            case "triangle":
              return (
                <svg
                  width={shape.size}
                  height={shape.size}
                  viewBox="0 0 100 100"
                  className="overflow-visible"
                >
                  <polygon
                    points="50,15 90,85 10,85"
                    style={{
                      fill: shape.color,
                      stroke: "rgba(0,0,0,0.1)",
                      strokeWidth: 2,
                    }}
                  />
                </svg>
              );
            default:
              return null;
          }
        };

        return (
          <motion.div
            key={shape.id}
            className="absolute"
            style={{
              left: `${shape.initialX}%`,
              top: `${shape.initialY}%`,
            }}
            animate={{
              left: shape.animateX.map(x => `${x}%`),
              top: shape.animateY.map(y => `${y}%`),
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {renderShape()}
          </motion.div>
        );
      })}
    </div>
  );
}
