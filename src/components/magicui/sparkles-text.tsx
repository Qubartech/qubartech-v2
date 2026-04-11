"use client";

import { cn } from "@/lib/utils";
import React, { CSSProperties, useState } from "react";

export interface SparklesTextProps {
  text: string;
  className?: string;
  sparklesCount?: number;
  colors?: {
    first: string;
    second: string;
  };
}

export default function SparklesText({
  text,
  className,
  sparklesCount = 10,
  colors = { first: "#9E7AFF", second: "#FE8BBB" },
}: SparklesTextProps) {
  const [sparkles] = useState(() =>
    Array.from({ length: sparklesCount }).map(() => ({
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
    }))
  );

  return (
    <div className={cn("relative inline-block", className)}>
      <span className="relative z-10">{text}</span>
      <div className="absolute inset-0">
        {sparkles.map((sparkle, i) => (
          <span
            key={i}
            className="pointer-events-none absolute inline-block opacity-0"
            style={
              {
                "--x": sparkle.x,
                "--y": sparkle.y,
                "--delay": sparkle.delay,
                left: "var(--x)",
                top: "var(--y)",
                animation: "sparkle 2s ease-in-out infinite",
                animationDelay: "var(--delay)",
              } as CSSProperties
            }
          >
            <svg
              className="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                fill={i % 2 === 0 ? colors.first : colors.second}
              />
            </svg>
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes sparkle {
          0%,
          100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
