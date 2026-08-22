"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";
import {
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaGlobe,
  FaCode,
  FaMobileAlt,
  FaCrown,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";

export default function TeamCard({ member }) {
  const { name, position, image, social } = member || {};
  const defaultImage =
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";

  // Derive specialized role badge
  const posLower = (position || "").toLowerCase();
  const nameLower = (name || "").toLowerCase();

  let roleBadge = {
    text: "Web Engineer",
    bg: "bg-blue-950/75 text-blue-300 border-blue-500/40",
    icon: <FaCode className="text-[10px]" />,
  };

  if (
    posLower.includes("co-founder") ||
    nameLower.includes("tahir") ||
    nameLower.includes("rafi") ||
    nameLower.includes("rakib")
  ) {
    roleBadge = {
      text: "Co-Founder",
      bg: "bg-purple-950/80 text-purple-300 border-purple-500/40",
      icon: <FaCrown className="text-[10px] text-amber-400" />,
    };
  } else if (posLower.includes("android") || posLower.includes("mobile")) {
    roleBadge = {
      text: "Android Lead",
      bg: "bg-emerald-950/80 text-emerald-300 border-emerald-500/40",
      icon: <FaMobileAlt className="text-[10px]" />,
    };
  }

  const socialLinks = [
    {
      key: "linkedin",
      icon: FaLinkedinIn,
      label: "LinkedIn",
      hoverClass: "hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5]",
    },
    {
      key: "github",
      icon: FaGithub,
      label: "GitHub",
      hoverClass: "hover:bg-[#24292e] hover:text-white hover:border-[#24292e] dark:hover:bg-[#24292e] dark:hover:text-white dark:hover:border-[#3b434b]",
    },
    {
      key: "x",
      icon: FaXTwitter,
      label: "X",
      hoverClass: "hover:bg-black hover:text-white hover:border-black dark:hover:bg-black dark:hover:text-white dark:hover:border-white/20",
    },
    {
      key: "facebook",
      icon: FaFacebookF,
      label: "Facebook",
      hoverClass: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
    },
    {
      key: "portfolio",
      icon: FaGlobe,
      label: "Portfolio",
      hoverClass: "hover:bg-gradient-to-r hover:from-mainColor hover:to-indigo-600 hover:text-white hover:border-mainColor",
    },
  ].filter((item) => social?.[item.key]);

  const primaryPortfolio = social?.portfolio || social?.github || social?.linkedin;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative flex flex-col h-full rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-md hover:shadow-2xl hover:border-mainColor/50 dark:hover:border-mainColor/40 transition-all duration-500 overflow-hidden"
    >
      <BorderBeam size={180} duration={15} delay={0} />

      {/* Image & Overlay Area */}
      <div className="relative aspect-[4/4.5] sm:aspect-[4/4.8] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={image || defaultImage}
          alt={`${name} - ${position}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
          priority={false}
        />

        {/* Ambient Dark Gradient on Image Bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/25 to-transparent" />

        {/* Top Floating Badge */}
        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-md border shadow-sm ${roleBadge.bg}`}
          >
            {roleBadge.icon}
            <span>{roleBadge.text}</span>
          </span>
        </div>

        {/* Top Right Active Status Pulse */}
        <div className="absolute top-3.5 right-3.5 z-10">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-950/70 backdrop-blur-md border border-white/10 text-[10px] font-semibold text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Active</span>
          </span>
        </div>

        {/* Floating Social Media Dock */}
        {socialLinks.length > 0 && (
          <div className="absolute bottom-3 inset-x-3 z-10 flex justify-center items-center gap-1.5">
            <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-gray-950/80 backdrop-blur-md border border-white/10 shadow-lg">
              {socialLinks.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.key}
                    href={social[item.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} on ${item.label}`}
                    title={`${item.label}: ${name}`}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 flex items-center justify-center text-white border border-white/5 transition-all duration-200 hover:scale-110 ${item.hoverClass}`}
                  >
                    <IconComponent className="text-xs sm:text-sm fill-current text-white" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Member Details */}
      <div className="p-5 flex-1 flex flex-col justify-center gap-1.5 text-center sm:text-left bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-black tracking-tight text-gray-900 dark:text-white group-hover:text-mainColor dark:group-hover:text-blue-400 transition-colors duration-300">
            {name}
          </h3>
          {primaryPortfolio && (
            <a
              href={primaryPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-gray-400 hover:text-mainColor"
              title="Open Profile"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
        <p className="text-xs font-semibold text-mainColor dark:text-blue-400 line-clamp-1">
          {position}
        </p>
      </div>

      {/* Bottom Accent Gradient Glow Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-mainColor via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}
