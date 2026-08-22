"use client";
import React, { useState, useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import { productsData } from "@/data/productsData";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import BorderBeam from "@/components/magicui/border-beam";
import Faq from "../faq";
import HaveQuestion from "../haveQuestion";

export function ProductContent({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allProducts = useMemo(() => {
    const list = products && products.length > 0 ? products : productsData;
    return list.filter((p) => {
      const isInactive = p.isActive === false || p.isActive === "false" || p.isActive === 0;
      const noPm = p.hasProjectManagement === false || p.hasProjectManagement === "false" || p.hasProjectManagement === 0;
      return !isInactive && !noPm;
    });
  }, [products]);

  const categories = [
    { id: "all", label: "All Products", count: allProducts.length },
    {
      id: "nonprofit",
      label: "❤️ Non-Profit & Community",
      count: allProducts.filter((p) => p.isNonProfit || p.category?.toLowerCase().includes("non-profit")).length,
    },
    {
      id: "productivity",
      label: "⚡ Productivity & Tools",
      count: allProducts.filter((p) => p.category?.toLowerCase().includes("productivity")).length,
    },
    {
      id: "education",
      label: "🎓 Education & Analytics",
      count: allProducts.filter((p) => p.category?.toLowerCase().includes("education")).length,
    },
  ];

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" ||
        (selectedCategory === "nonprofit" && (p.isNonProfit || p.category?.toLowerCase().includes("non-profit"))) ||
        (selectedCategory === "productivity" && p.category?.toLowerCase().includes("productivity")) ||
        (selectedCategory === "education" && p.category?.toLowerCase().includes("education"));

      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchesCategory && matchesSearch;
    });
  }, [allProducts, selectedCategory, searchQuery]);

  return (
    <div className="pt-8 pb-16 md:pb-24 space-y-12">
      {/* Top Stats Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        {[
          { label: "Active In-House Products", value: "4+ Live" },
          { label: "Community & Non-Profit", value: "100% Free" },
          { label: "Architecture", value: "AI & Modern Web" },
          { label: "Code Ownership", value: "100% In-House" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm"
          >
            <div className="text-xl sm:text-2xl font-extrabold text-mainColor dark:text-emerald-400">
              {stat.value}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 font-medium mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Featured Non-Profit Spotlight Banner: Al-Quran Kareem */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-[#071d18] to-gray-950 border border-emerald-500/40 p-6 sm:p-8 lg:p-10 shadow-2xl text-white">
        <BorderBeam size={280} duration={10} delay={0} />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
              <span>❤️ Featured Non-Profit Project</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
              Al-Quran Kareem — Digital Quran Platform
            </h3>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl font-normal">
              A 100% free, ad-free digital sanctuary built as a Sadaqah Jariyah initiative. Features ayah-by-ayah audio recitations from 15+ world-class Qaris, verified multi-language translations (English, Bengali, Urdu, Turkish), authentic Tafseer, and lightning-fast search.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://alquran.qubartech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-gray-950 bg-gradient-to-r from-emerald-300 to-teal-200 hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
              >
                <span>Read & Listen Live (alquran.qubartech.com)</span>
                <span>↗</span>
              </a>

              <Link
                href="/products/alquran"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all backdrop-blur-md"
              >
                <span>View Project Story & Architecture</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="p-6 rounded-2xl bg-emerald-900/40 border border-emerald-500/30 backdrop-blur-md text-center max-w-xs space-y-2">
              <div className="text-5xl">📖</div>
              <div className="text-base font-bold text-emerald-300">100% Free & Open</div>
              <p className="text-xs text-gray-300">
                Zero advertisements, zero user tracking, and zero paywalls for the global Ummah.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat.id
                  ? "bg-mainColor text-white shadow-md shadow-mainColor/25"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search products or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 pl-9 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor"
          />
          <svg
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Products Grid Showcase */}
      <div className="space-y-10">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <ProductCard key={product.id || index} product={product} index={index} />
          ))
        ) : (
          <div className="text-center py-16 p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <div className="text-4xl mb-2">🔍</div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">No products found</h4>
            <p className="text-xs text-gray-500 mt-1">Try selecting another category or clearing your search query.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-mainColor text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Custom SaaS & Product Engineering Partnership CTA */}
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-mainColor/10 via-indigo-500/10 to-purple-500/10 dark:from-mainColor/20 dark:via-indigo-500/20 dark:to-purple-500/20 border border-mainColor/30 text-center space-y-4 max-w-4xl mx-auto shadow-xl">
        <div className="text-3xl">💡</div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
          Have an Idea for a New Product or Community Tool?
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          We partner with visionary founders and open-source advocates to engineer, build, and deploy production-grade software and AI applications. Let&apos;s build together.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-mainColor to-indigo-600 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg text-sm"
          >
            <span>Start a Project Partnership</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      <HaveQuestion />
      <Faq />
    </div>
  );
}
