"use client";
import React from "react";
import Title from "../title";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import SparklesText from "@/components/magicui/sparkles-text";
import { motion } from "framer-motion";

function Welcome() {
  const highlights = [
    "Enterprise AI Strategy & System Architecture",
    "Zero-Hallucination RAG & Private LLM Deployment",
    "Continuous AI Monitoring, Evals & Iteration",
  ];

  const stats = [
    { label: "AI & Custom Projects", value: "140+" },
    { label: "PoC Launch Timeline", value: "4 Weeks" },
    { label: "Client Satisfaction", value: "99.2%" },
    { label: "Zero Data Leakage", value: "100% Secure" },
  ];

  return (
    <div className="relative px-4 py-12 ring-1 ring-transparent backdrop-blur-sm sm:px-8 md:px-10 mb-12 from-white to-gray-50 dark:from-gray-900/90 dark:to-[#0b1327] rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-200/80 dark:border-gray-800">
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute -left-20 top-6 h-40 w-40 rounded-full bg-mainColor/15 blur-3xl" />
        <div className="absolute right-0 top-10 h-32 w-32 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative space-y-6 text-center max-w-4xl mx-auto">
        <AnimatedGradientText className="mx-auto">
          <span
            className="h-2 w-2 rounded-full bg-mainColor dark:bg-emerald-300 mr-2 animate-pulse"
            aria-hidden="true"
          ></span>
          <span className="text-xs sm:text-sm font-semibold">
            Engineering Enterprise AI & Intelligent Software
          </span>
        </AnimatedGradientText>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Title title="Welcome to " className="text-center inline" />
          <SparklesText
            text="Qubartech AI"
            className="text-2xl lg:text-4xl font-extrabold inline"
            sparklesCount={10}
            colors={{ first: "#04ba90", second: "#6366f1" }}
          />
        </motion.div>

        <p className="mx-auto max-w-3xl text-base sm:text-lg font-medium leading-relaxed text-gray-700 dark:text-gray-300">
          We are an elite software engineering and artificial intelligence powerhouse. We partner with ambitious startups, fast-growing tech brands, and enterprises worldwide to architect, build, and deploy production-grade AI solutions with uncompromising security and rapid execution.
        </p>

        {/* Highlights Row */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {highlights.map((h, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-800 dark:text-gray-200 shadow-sm"
            >
              <span className="text-mainColor font-bold">✓</span>
              <span>{h}</span>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800/80">
          {stats.map((s, idx) => (
            <div key={idx} className="p-3 text-center">
              <div className="text-xl sm:text-2xl font-extrabold text-mainColor dark:text-emerald-400">
                {s.value}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Welcome;
