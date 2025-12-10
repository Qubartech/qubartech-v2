"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProductCard({ product, index }) {
  const { name, description, image, icon, color } = product;
  const isEven = index % 2 === 0;

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, x: isEven ? -50 : 50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15 + 0.1,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.5 },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, x: isEven ? 50 : -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15 + 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center py-8 md:py-12 lg:py-16 ${
          isEven ? "lg:grid-flow-col" : "lg:grid-flow-col-dense"
        }`}
      >
        {/* Image Container */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true, amount: 0.3 }}
          className={`group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 h-72 sm:h-80 md:h-96 lg:h-[450px] ${
            isEven ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div
            className={`relative w-full h-full bg-gradient-to-br ${color} flex items-center justify-center`}
          >
            {image ? (
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority={false}
              />
            ) : (
              <div className="text-8xl md:text-9xl opacity-20">{icon}</div>
            )}
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Accent border */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mainColor to-blue-500" />
        </motion.div>

        {/* Content Container */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className={`lg:order-${isEven ? "2" : "1"}`}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: index * 0.15 + 0.1 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 rounded-full text-sm font-semibold text-mainColor bg-mainColor/10 dark:bg-mainColor/20">
              Product {index + 1}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: index * 0.15 + 0.15 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight"
          >
            {name}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: index * 0.15 + 0.2 }}
            className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8 max-w-lg"
          >
            {description}
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: index * 0.15 + 0.25 }}
            className="px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-mainColor to-blue-500 hover:shadow-xl transition-all duration-300 inline-block"
          >
            Explore More →
          </motion.button>
        </motion.div>
      </div>

      {/* Divider for desktop */}
      {index < 1 && (
        <div className="hidden lg:block h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent my-8 lg:my-12" />
      )}
    </motion.div>
  );
}
