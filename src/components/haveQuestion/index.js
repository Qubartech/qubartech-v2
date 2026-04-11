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
        className="relative max-w-4xl mx-auto"
      >
        <div className="group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700 p-8 md:p-12">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute top-0 right-0 w-96 h-96 bg-mainColor/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Left Content */}
              <div className="flex-grow">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-xl md:text-4xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3 leading-tight"
                >
                  Have any questions about us?
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-base md:text-md text-gray-600 dark:text-gray-400"
                >
                  Don&apos;t hesitate to contact us. Our team is always ready to help and answer any
                  questions you might have.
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
                <motion.button
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 md:px-12 py-4 md:py-5 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-xl transition-all duration-300 group/btn relative overflow-hidden"
                >
                  {/* Button shine effect */}
                  <Link href="/contact">
                    <span className="absolute inset-0 bg-white/20 transform -skew-x-12 group-hover/btn:translate-x-full transition-transform duration-500" />
                    <span className="relative flex items-center gap-2">
                      Contact Us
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
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* Bottom accent bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mainColor via-blue-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
      </motion.div>
    </Slide>
  );
}
