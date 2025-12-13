"use client";

import { cn } from "@/lib/utils";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

export default function ShimmerButton({
  children,
  className,
  shimmerColor = "#ffffff",
  shimmerSize = "0.05em",
  borderRadius = "100px",
  shimmerDuration = "3s",
  background = "rgba(0, 0, 0, 1)",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <motion.button
      style={
        {
          "--shimmer-color": shimmerColor,
          "--shimmer-size": shimmerSize,
          "--border-radius": borderRadius,
          "--shimmer-duration": shimmerDuration,
          "--background": background,
        } as React.CSSProperties
      }
      className={cn(
        "group relative overflow-hidden rounded-[--border-radius] bg-[--background] px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105",
        "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_var(--shimmer-duration)_infinite] before:bg-gradient-to-r before:from-transparent before:via-[--shimmer-color]/50 before:to-transparent",
        className,
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <style jsx>{`
        @keyframes shimmer {
          to {
            transform: translateX(100%);
          }
        }
      `}</style>
    </motion.button>
  );
}
