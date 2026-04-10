"use client";
import React from "react";
import Title from "../title";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import SparklesText from "@/components/magicui/sparkles-text";
import { motion } from "framer-motion";

function Welcome() {
  const highlights = [
    "Product strategy to launch",
    "Cloud-native, security-first delivery",
    "Continuous support and iteration",
  ];

  const stats = [
    { label: "Projects delivered", value: "120+" },
    { label: "Avg. launch time", value: "8 weeks" },
    { label: "Client satisfaction", value: "98%" },
  ];

  return (
    <div className="relative px-4 py-10m ring-1 ring-transparent backdrop-blur-sm sm:px-8 md:px-10 mb-9  from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-800 py-10">
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute -left-20 top-6 h-40 w-40 rounded-full bg-mainColor/15 blur-3xl" />
        <div className="absolute right-0 top-10 h-32 w-32 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative space-y-6 text-center">
        <AnimatedGradientText className="mx-auto">
          <span
            className="h-2 w-2 rounded-full bg-mainColor dark:bg-emerald-300 mr-2"
            aria-hidden="true"
          ></span>
          <span className="text-sm font-semibold">Building software that lasts</span>
        </AnimatedGradientText>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Title title="Welcome to " className="text-center inline" />
          <SparklesText
            text="Qubartech"
            className="text-2xl lg:text-3xl font-bold inline"
            sparklesCount={8}
            colors={{ first: "#04ba90", second: "#3b82f6" }}
          />
        </motion.div>

        <p className="mx-auto max-w-3xl text-base font-medium leading-7 text-gray-700 dark:text-gray-400 sm:text-lg">
          We are a Bangladesh-based team crafting secure, scalable web and mobile products. From
          discovery to delivery, we partner closely to ship reliable experiences for global clients.
        </p>
      </div>
    </div>
  );
}

export default Welcome;
