import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import useWindowDimensions from "./../../../hook/getWindowDimensions";
import ProjectModal from "./projectModal";

export default function Projects({ items, isGridView }) {
  const [open, setOpen] = useState(false);
  const [projectId, setProjectId] = useState("");
  const handleOpen = (id) => {
    setOpen(true);
    setProjectId(id);
  };

  const { width } = useWindowDimensions();

  return (
    <>
      <AnimatePresence mode="popLayout">
        {items.map((item) => {
          const { id, imageSrc, placeholderSrc, name, category = [], description } = item || {};
          return (
            <motion.div
              layout={width > 768 ? true : false}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4 }}
              key={id}
              className={`w-full relative shadow-sm hover:shadow-md transition-shadow rounded-xl overflow-hidden ${!isGridView ? "bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800" : ""}`}
            >
              <div
                className={`group relative projectBtn w-full overflow-hidden hover:cursor-pointer rounded-xl ${
                  isGridView
                    ? "h-64 sm:h-52 lg:h-64"
                    : "flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-4 h-auto"
                }`}
                onClick={() => handleOpen(id)}
              >
                {/* Image Section */}
                <div
                  className={`${
                    isGridView
                      ? "w-full h-full absolute inset-0 bg-gray-100 dark:bg-gray-800"
                      : "shrink-0 w-full sm:w-60 h-40 sm:h-28 md:h-36 overflow-hidden rounded-md relative bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  <img
                    src={Array.isArray(imageSrc) ? imageSrc[0] : imageSrc}
                    alt={name}
                    className="object-cover absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Content Section */}
                {isGridView ? (
                  // Grid View hover overlay - High-end Glassmorphism
                  <div className="absolute bg-white/40 dark:bg-black/50 backdrop-blur-xl p-5 w-full -bottom-full group-hover:bottom-0 left-0 z-30 flex flex-col justify-center items-center transition-all ease-in-out duration-500 border-t border-white/50 dark:border-gray-700/50 shadow-[0_-8px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.6)] rounded-t-3xl">
                    <div className="font-bold capitalize text-xl text-center mb-3 text-gray-900 dark:text-white drop-shadow-md group-hover:translate-y-0 translate-y-4 transition-transform duration-500 delay-75">{name}</div>
                    <div className="flex flex-wrap justify-center gap-2 group-hover:translate-y-0 translate-y-4 transition-transform duration-500 delay-100">
                      {category.map((cat, idx) => (
                        <span
                          key={idx}
                          className="bg-white/70 dark:bg-gray-800/80 backdrop-blur-md text-blue-900 dark:text-blue-300 text-xs px-3 py-1.5 rounded-lg font-bold border border-white/60 dark:border-gray-600/50 shadow-sm"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  // List (Tile) View adjacent info
                  <div className="w-full flex-grow flex flex-col justify-center py-2 relative z-10 text-left">
                    <div className="font-semibold text-lg md:text-xl capitalize line-clamp-1 text-gray-900 dark:text-gray-100">
                      {name}
                    </div>
                    <div className="text-sm line-clamp-2 mt-1 mb-3 text-gray-600 dark:text-gray-400">
                      {description ||
                        "Explore this amazing project by hovering or clicking. Built with modern tools and clean code principles."}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {category.map((cat, idx) => (
                        <span
                          key={idx}
                          className="bg-blue-50 border border-blue-200 text-blue-700 text-xs px-2.5 py-0.5 rounded-full dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300 capitalize"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <ProjectModal open={open} handleOpen={handleOpen} setOpen={setOpen} projectId={projectId} />
    </>
  );
}
