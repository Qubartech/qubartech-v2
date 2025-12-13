"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

export default function ParticlesBackground({
  className,
  quantity = 30,
  staticity = 50,
  ease = 50,
}: {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const canvasSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio : 1;

  useEffect(() => {
    if (canvasRef.current) {
      context.current = canvasRef.current.getContext("2d");
    }
    initCanvas();
    animate();
    window.addEventListener("resize", initCanvas);

    return () => {
      window.removeEventListener("resize", initCanvas);
    };
  }, []);

  const initCanvas = () => {
    if (canvasContainerRef.current && canvasRef.current && context.current) {
      particles.current.length = 0;
      canvasSize.current.w = canvasContainerRef.current.offsetWidth;
      canvasSize.current.h = canvasContainerRef.current.offsetHeight;
      canvasRef.current.width = canvasSize.current.w * dpr;
      canvasRef.current.height = canvasSize.current.h * dpr;
      canvasRef.current.style.width = canvasSize.current.w + "px";
      canvasRef.current.style.height = canvasSize.current.h + "px";
      context.current.scale(dpr, dpr);
    }
  };

  const circleParams = (): Particle => {
    const x = Math.floor(Math.random() * canvasSize.current.w);
    const y = Math.floor(Math.random() * canvasSize.current.h);
    const size = Math.floor(Math.random() * 2) + 1;
    const speedX = (Math.random() - 0.5) * 0.5;
    const speedY = (Math.random() - 0.5) * 0.5;
    const opacity = Math.random() * 0.5 + 0.2;
    return { x, y, size, speedX, speedY, opacity };
  };

  const drawCircle = (particle: Particle, update = false) => {
    if (context.current) {
      const { x, y, size, opacity } = particle;
      context.current.translate(x, y);
      context.current.beginPath();
      context.current.arc(0, 0, size, 0, 2 * Math.PI);
      context.current.fillStyle = `rgba(59, 130, 246, ${opacity})`;
      context.current.fill();
      context.current.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!update) {
        particles.current.push(particle);
      }
    }
  };

  const animate = () => {
    if (context.current && canvasRef.current) {
      context.current.clearRect(
        0,
        0,
        canvasSize.current.w,
        canvasSize.current.h,
      );

      if (particles.current.length < quantity) {
        drawCircle(circleParams());
      }

      particles.current.forEach((particle, i) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x > canvasSize.current.w) particle.x = 0;
        else if (particle.x < 0) particle.x = canvasSize.current.w;
        if (particle.y > canvasSize.current.h) particle.y = 0;
        else if (particle.y < 0) particle.y = canvasSize.current.h;

        drawCircle(particle, true);
      });
    }
    window.requestAnimationFrame(animate);
  };

  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} ref={canvasContainerRef}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
