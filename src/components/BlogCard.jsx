"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import BorderBeam from "@/components/magicui/border-beam";
import ShimmerButton from "@/components/magicui/shimmer-button";

export default function BlogCard({ blog, index }) {
  const { title, author, category, readTime, image, description, url, date } =
    blog;

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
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
      <Link href={url} target="_blank" rel="noopener noreferrer">
        <div className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-slate-800 h-full flex flex-col hover:-translate-y-2">
          <BorderBeam size={200} duration={15} delay={index * 2} />
          {/* Image Container */}
          <div className="relative h-56 sm:h-64 md:h-72 w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              priority={false}
            />
            {/* Category Badge */}
            <div className="absolute top-4 right-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-mainColor/90">
                {category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between">
            {/* Date */}
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {new Date(date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-mainColor transition-colors duration-300 line-clamp-2">
              {title}
            </h3>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-grow">
              {description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-mainColor to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                  {author.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                    {author.split(" ")[0]}
                  </p>
                </div>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">
                {readTime}
              </span>
            </div>
          </div>

          {/* Hover accent */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mainColor to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </div>
      </Link>
    </motion.div>
  );
}
