"use client";

import React, { useState, useMemo } from "react";
import TeamCard from "./teamCard";
import { Users, Code, Smartphone, Crown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TeamDirectory({ initialMembers = [] }) {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredMembers = useMemo(() => {
    if (selectedFilter === "founders") {
      return initialMembers.filter((m) => {
        const pos = (m.position || "").toLowerCase();
        const name = (m.name || "").toLowerCase();
        return pos.includes("co-founder") || name.includes("tahir") || name.includes("rafi") || name.includes("rakib");
      });
    }
    if (selectedFilter === "web") {
      return initialMembers.filter((m) => {
        const pos = (m.position || "").toLowerCase();
        return pos.includes("web") || pos.includes("frontend") || pos.includes("full");
      });
    }
    if (selectedFilter === "mobile") {
      return initialMembers.filter((m) => {
        const pos = (m.position || "").toLowerCase();
        return pos.includes("android") || pos.includes("mobile") || pos.includes("app");
      });
    }
    return initialMembers;
  }, [initialMembers, selectedFilter]);

  const categories = [
    { id: "all", label: "All Members", count: initialMembers.length, icon: Users },
    {
      id: "founders",
      label: "Co-Founders & Leadership",
      count: initialMembers.filter((m) => {
        const pos = (m.position || "").toLowerCase();
        const name = (m.name || "").toLowerCase();
        return pos.includes("co-founder") || name.includes("tahir") || name.includes("rafi") || name.includes("rakib");
      }).length,
      icon: Crown,
    },
    {
      id: "web",
      label: "Web Engineering",
      count: initialMembers.filter((m) => {
        const pos = (m.position || "").toLowerCase();
        return pos.includes("web") || pos.includes("frontend") || pos.includes("full");
      }).length,
      icon: Code,
    },
    {
      id: "mobile",
      label: "Mobile / Android",
      count: initialMembers.filter((m) => {
        const pos = (m.position || "").toLowerCase();
        return pos.includes("android") || pos.includes("mobile") || pos.includes("app");
      }).length,
      icon: Smartphone,
    },
  ];

  return (
    <div className="space-y-12">
      {/* Team Capability Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 text-center shadow-sm">
          <div className="text-2xl sm:text-3xl font-black text-mainColor dark:text-emerald-400">100%</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-1">In-House Engineers</div>
        </div>
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 text-center shadow-sm">
          <div className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400">15+</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-1">Shipped Products</div>
        </div>
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 text-center shadow-sm">
          <div className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400">Full-Stack</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-1">Web & Mobile Depth</div>
        </div>
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 text-center shadow-sm">
          <div className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400">Agile</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-1">Sprint-Driven Delivery</div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-3xl mx-auto">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedFilter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedFilter(cat.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                isActive
                  ? "bg-mainColor text-white shadow-lg shadow-mainColor/25 scale-[1.03]"
                  : "bg-white/90 dark:bg-gray-900/90 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200/80 dark:border-gray-800 shadow-sm"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{cat.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                  isActive ? "bg-white/20 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Team Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedFilter}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto"
        >
          {filteredMembers.map((member, idx) => (
            <TeamCard key={idx} member={member} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
