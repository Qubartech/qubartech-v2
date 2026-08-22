import React from "react";
import Link from "next/link";
import { Slide } from "react-awesome-reveal";
import { motion } from "framer-motion";

export default function ChooseUsCard({ amount, title, icon = "bx-rocket", subtitle = "Startup Advantage" }) {
  return (
    <Slide triggerOnce direction="up">
      <motion.div
        className="group relative w-full from-white to-gray-50 dark:from-slate-900 dark:to-slate-900 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-mainColor dark:shadow-lg dark:hover:shadow-2xl px-6 py-8 h-full dark:hover:border-blue-400"
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Gradient background effect on hover */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-mainColor/5 to-blue-500/5
            dark:from-mainColor/10 dark:to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-mainColor via-indigo-500 to-purple-600 text-white shadow-xl shadow-mainColor/25 transition duration-500 group-hover:scale-105">
            <i className={`bx ${icon} text-3xl`} aria-hidden="true"></i>
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white bg-gradient-to-r from-mainColor to-indigo-500 bg-clip-text text-transparent">
              {amount}
            </h2>
            <p className="text-base font-semibold text-gray-800 transition-colors duration-300 group-hover:text-mainColor dark:text-gray-200 dark:group-hover:text-emerald-400">
              {title}
            </p>
          </div>

          <Link href="/about" className="flex items-center gap-2 text-sm font-semibold text-mainColor/90 transition group-hover:translate-x-1 group-hover:text-indigo-600 dark:text-blue-300">
            <span>{subtitle}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r
            from-mainColor to-blue-500 w-0 group-hover:w-36 transition-all duration-300 rounded-full"
        />
      </motion.div>
    </Slide>
  );
}
