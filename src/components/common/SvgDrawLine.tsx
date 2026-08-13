"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";

interface SvgDrawLineProps {
  className?: string;
  pathD?: string;
  strokeColor?: string;
}

export function SvgDrawLine({
  className = "",
  pathD = "M0 10 Q 150 40 300 10 T 600 10",
  strokeColor = "#FE7F2D",
}: SvgDrawLineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pathRef.current || !containerRef.current) return;

    const path = pathRef.current;
    const pathLength = path.getTotalLength();

    path.style.strokeDasharray = `${pathLength}`;
    path.style.strokeDashoffset = `${pathLength}`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate(path, {
            strokeDashoffset: [pathLength, 0],
            duration: 1200,
            ease: "outQuart",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`w-full overflow-hidden ${className}`}>
      <svg className="w-full h-8 overflow-visible" viewBox="0 0 600 50" fill="none">
        <path
          ref={pathRef}
          d={pathD}
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
