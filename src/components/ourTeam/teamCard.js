"use client";
import Image from "next/image";
import React from "react";
import { Slide } from "react-awesome-reveal";
import { motion } from "framer-motion";
import BorderBeam from "@/components/magicui/border-beam";

export default function TeamCard({ member }) {
  const { name, position, image, social } = member || {};
  const defaultImage =
    "https://i.ibb.co/phyw7q8/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-free-vector.jpg";
  const socialLinks = [
    { key: "linkedin", icon: "fab fa-linkedin", label: "LinkedIn" },
    { key: "github", icon: "fab fa-github", label: "GitHub" },
    { key: "facebook", icon: "fab fa-facebook", label: "Facebook" },
    { key: "x", icon: "fab fa-twitter", label: "Twitter" },
    { key: "portfolio", icon: "fas fa-globe", label: "Portfolio" },
  ].filter((item) => social?.[item.key]);

  return (
    <Slide direction="up" cascade triggerOnce damping="0.9" className="h-full">
      <motion.div
        className="group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:!border-gray-800 hover:border-mainColor dark:hover:border-blue-400 dark:shadow-lg dark:hover:shadow-2xl flex flex-col h-full hover:cursor-pointer"
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        <BorderBeam size={200} duration={20} delay={0} />

        {/* Image Container */}
        <div className="relative h-56 sm:h-64 md:h-96 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex-shrink-0">
          <Image
            src={image || defaultImage}
            alt={`${name} - ${position}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            priority={false}
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Hover Info Badge */}
          {socialLinks.length > 0 && (
            <motion.div
              className="absolute inset-0 flex items-end justify-center bottom-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ y: 10 }}
              whileHover={{ y: 0 }}
            >
              <div className="flex gap-2">
                {socialLinks.map((item) => (
                  <motion.a
                    key={item.key}
                    href={social[item.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} on ${item.label}`}
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-mainColor hover:bg-mainColor hover:text-white transition-all duration-300 hover:scale-110"
                    whileHover={{ scale: 1.2 }}
                  >
                    <i className={`${item.icon} text-lg`}></i>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 text-center flex-grow flex flex-col justify-center gap-3">
          <motion.h3
            className="text-lg md:text-xl font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-mainColor dark:group-hover:text-blue-400 transition-colors duration-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {name}
          </motion.h3>
          <motion.p
            className="text-sm md:text-base font-semibold text-mainColor dark:text-blue-400 line-clamp-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {position}
          </motion.p>
        </div>

        {/* Bottom accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mainColor via-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
      </motion.div>
    </Slide>
  );
}
