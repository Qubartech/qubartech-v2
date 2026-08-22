"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import BorderBeam from "@/components/magicui/border-beam";

export default function ProductCard({ product, index }) {
  const {
    id,
    name,
    shortName,
    slug = product.id.toString(),
    description,
    image,
    icon,
    color,
    liveUrl,
    link,
    features = [],
    tags = [],
    techStack = [],
    isNonProfit = false,
    badge,
    category,
    status = "live",
  } = product;

  const targetLiveUrl = liveUrl || link || "#";
  const detailUrl = `/products/${slug}`;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative rounded-3xl bg-white dark:bg-gray-900/90 border ${
        isNonProfit
          ? "border-emerald-500/40 shadow-2xl shadow-emerald-500/10"
          : "border-gray-200/90 dark:border-gray-800 shadow-xl"
      } p-6 sm:p-8 lg:p-10 overflow-hidden group hover:border-mainColor/60 transition-all duration-500`}
    >
      {isNonProfit && <BorderBeam size={300} duration={14} delay={0} />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual / Screenshot Column */}
        <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
          <div className="relative rounded-2xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500 border border-gray-200/80 dark:border-gray-800 h-64 sm:h-72 md:h-80 lg:h-96">
            <div className={`relative w-full h-full bg-gradient-to-br ${color} flex items-center justify-center`}>
              {image ? (
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="text-8xl opacity-25">{icon}</div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              {/* Floating Live Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                {isNonProfit ? (
                  <span className="px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                    <span>❤️</span> Non-Profit Initiative
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-gray-950/80 border border-gray-700/60 text-gray-200 text-[11px] font-bold shadow-lg backdrop-blur-md">
                    {badge || category || "Production SaaS"}
                  </span>
                )}
              </div>

              {/* Bottom Quick Overlay */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-white/40 dark:border-gray-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-xl">{icon}</span>
                  <span className="font-bold text-gray-900 dark:text-white truncate">
                    {shortName || name}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] border border-emerald-500/20 flex-shrink-0">
                  {isNonProfit ? "100% Free" : status === "beta" ? "Beta" : status === "development" ? "In Development" : "Live"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className={`lg:col-span-6 space-y-4 text-left ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          {/* Header Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-mainColor/10 text-mainColor dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              {category || "Software"}
            </span>
            {isNonProfit && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                100% Free & Ad-Free
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
            <Link href={detailUrl} className="hover:text-mainColor transition">
              {name}
            </Link>
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            {description}
          </p>

          {/* Key Feature Bullets */}
          {features && features.length > 0 && (
            <div className="space-y-1.5 pt-1">
              {features.slice(0, 3).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="text-mainColor font-bold">✓</span>
                  <span>{typeof feat === "string" ? feat : feat.title}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack / Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {(techStack.length > 0 ? techStack : tags).slice(0, 4).map((t, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-[11px] font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              href={detailUrl}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-lg hover:shadow-mainColor/25 hover:-translate-y-0.5 transition-all text-xs sm:text-sm group"
            >
              <span>View Product Details</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>

            {targetLiveUrl && (
              <a
                href={targetLiveUrl}
                target={targetLiveUrl.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 font-semibold hover:border-mainColor hover:text-mainColor dark:hover:text-emerald-400 transition text-xs sm:text-sm"
              >
                <span>Launch App</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
