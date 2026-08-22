"use client";
import React from "react";
import { Slide } from "react-awesome-reveal";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HaveQuestion(props) {
  return (
    <Slide direction="up" triggerOnce>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative max-w-5xl mx-auto my-12"
      >
        <div className="group relative bg-gradient-to-br from-white via-indigo-50/30 to-emerald-50/40 dark:from-[#0d1527] dark:via-gray-900 dark:to-[#08121f] rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-mainColor/20 dark:border-gray-700 p-8 md:p-12">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-mainColor/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left Content */}
              <div className="flex-grow text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2.5">
                  🚀 Let&apos;s Build Together
                </div>
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-3 leading-tight"
                >
                  Ready to deploy production AI or scale your software?
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl"
                >
                  Schedule a free 30-minute discovery call with our Senior AI Solutions Architects. We will review technical feasibility, outline a customized system blueprint, and provide transparent milestone pricing.
                </motion.p>
              </div>

              {/* Right CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex-shrink-0"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 md:px-10 py-4 md:py-4.5 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:shadow-xl hover:scale-105 transition-all duration-300 group/btn relative overflow-hidden text-sm sm:text-base shadow-lg"
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 group-hover/btn:translate-x-full transition-transform duration-500" />
                  <span className="relative flex items-center gap-2">
                    Book AI Strategy Call
                    <svg
                      className="w-5 h-5 transition-transform group-hover/btn:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Bottom accent bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mainColor via-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
      </motion.div>
    </Slide>
  );
}
