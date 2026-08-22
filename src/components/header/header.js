"use client";
import React from "react";
import useWindowDimensions from "./../../hook/getWindowDimensions";
import PageLayout from "../pageLayout";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import ParticlesBackground from "@/components/magicui/particles";
import AIHeroVisual from "@/components/ai/AIHeroVisual";

export default function Header({ onOpenStrategyModal }) {
  const { height, width } = useWindowDimensions();
  const fillViewport = height > 720 && width > 1024;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-emerald-50/40 dark:from-[#0b1020] dark:via-[#0f172a] dark:to-[#07111e]">
      <ParticlesBackground className="opacity-40" quantity={60} />
      <div className="absolute -left-10 top-10 h-80 w-80 rounded-full bg-mainColor/20 blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 h-64 w-64 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />

      <PageLayout>
        <div
          className={`grid grid-cols-1 items-center gap-10 overflow-hidden lg:grid-cols-12 ${
            fillViewport ? "min-h-[calc(100vh-90px)] py-8" : "py-12"
          }`}
        >
          <div className="lg:col-span-7 xl:max-w-[740px] flex flex-col gap-7 text-center lg:text-left z-10">
            {/* Startup Focus Badge */}
            <AnimatedGradientText className="self-center lg:self-start">
              <span className="h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-ping" aria-hidden="true"></span>
              <span className="text-xs sm:text-sm font-bold tracking-wide">
                🚀 Next-Gen AI Startup & Systems Engineering
              </span>
            </AnimatedGradientText>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white tracking-tight">
                We Build Next-Gen AI Products & Autonomous Systems That{" "}
                <span className="bg-gradient-to-r from-mainColor via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                  Launch Fast
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                We are a fast-moving AI engineering startup. We help founders and businesses design, ship, and scale production AI — from{" "}
                <strong className="text-mainColor dark:text-emerald-400 font-semibold">Autonomous Multi-Agent Workflows</strong> and{" "}
                <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">Zero-Hallucination Enterprise RAG</strong> to{" "}
                <strong className="text-purple-600 dark:text-purple-400 font-semibold">Custom LLMs & AI-Native Applications</strong> with 0 → 1 launch velocity.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col items-center gap-3.5 sm:flex-row lg:items-start">
              <button
                onClick={() => {
                  if (onOpenStrategyModal) onOpenStrategyModal("AI Startup MVP Consultation");
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-mainColor via-emerald-600 to-indigo-600 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-mainColor/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-mainColor/40 focus-visible:outline focus-visible:outline-2 group"
              >
                <span>Book Free AI Discovery Call</span>
                <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <button
                onClick={() => scrollToSection("ai-calculator-section")}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-white/70 dark:bg-gray-900/70 px-6 py-3.5 text-base font-semibold text-indigo-700 dark:text-indigo-300 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-800 dark:hover:border-indigo-500 dark:hover:text-white shadow-sm"
              >
                <span>💰 Estimate AI MVP Timeline</span>
              </button>

              <button
                onClick={() => scrollToSection("ai-playground-section")}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/40 px-5 py-3.5 text-base font-semibold text-emerald-700 dark:text-emerald-300 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 shadow-sm"
              >
                <span>⚡ Test Live Demos</span>
              </button>
            </div>

            {/* AI Performance Statistics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-left pt-2">
              {[
                { label: "Model Grounding Precision", value: "99.8%" },
                { label: "Rapid MVP Sprint Launch", value: "2-4 Wks" },
                { label: "Dedicated Founder Access", value: "100%" },
                { label: "Zero-Retention Private Cloud", value: "SOC2/GDPR" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 px-3.5 py-3 text-xs shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white bg-gradient-to-r from-mainColor to-indigo-500 bg-clip-text text-transparent">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-gray-600 dark:text-gray-400 font-medium leading-tight text-[11px]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual Card with Interactive Live AI Neural HUD */}
          <div className="lg:col-span-5 relative flex items-center justify-center w-full">
            <AIHeroVisual />
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
