import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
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
              className={`w-full relative shadow-sm hover:shadow-md transition-shadow rounded-lg ${!isGridView ? "bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800" : ""}`}
            >
              <div
                className={`relative projectBtn w-full overflow-hidden hover:cursor-pointer rounded-lg ${
                  isGridView 
                    ? "h-64 sm:h-52 lg:h-56" 
                    : "flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-4 h-auto"
                }`}
                onClick={() => handleOpen(id)}
              >
                {/* Image Section */}
                <div className={`${
                  isGridView 
                    ? "w-full h-full absolute inset-0" 
                    : "shrink-0 w-full sm:w-60 h-40 sm:h-28 md:h-36 overflow-hidden rounded-md relative"
                }`}>
                  <LazyLoadImage
                    src={Array.isArray(imageSrc) ? imageSrc[0] : imageSrc}
                    placeholderSrc={placeholderSrc}
                    threshold={100}
                    alt={name}
                    effect="blur"
                    height="100%"
                    width="100%"
                    className="object-cover absolute inset-0 h-full w-full transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Content Section */}
                {isGridView ? (
                  // Grid View hover overlay
                  <div className="absolute bg-white/90 dark:bg-gray-900/90 backdrop-blur h-[80px] w-full -bottom-full left-0 z-30 flex justify-center items-center slide-up transition-all ease-in-out duration-500 text-black dark:text-white">
                    <div>
                      <div className="font-semibold capitalize text-base text-center">
                        {name}
                      </div>
                      <div className="text-center text-sm mt-1">
                        {category.map((cat, idx) => (
                          <span 
                            key={idx} 
                            className="inline-block bg-blue-100 text-blue-800 text-[10px] sm:text-xs px-2 py-0.5 rounded-full mx-0.5 sm:mx-1 dark:bg-blue-900/30 dark:text-blue-300"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  // List (Tile) View adjacent info
                  <div className="w-full flex-grow flex flex-col justify-center py-2 relative z-10 text-left">
                    <div className="font-semibold text-lg md:text-xl capitalize line-clamp-1 text-gray-900 dark:text-gray-100">
                      {name}
                    </div>
                    <div className="text-sm line-clamp-2 mt-1 mb-3 text-gray-600 dark:text-gray-400">
                      {description || "Explore this amazing project by hovering or clicking. Built with modern tools and clean code principles."}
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

      <ProjectModal
        open={open}
        handleOpen={handleOpen}
        setOpen={setOpen}
        projectId={projectId}
      />
    </>
  );
}
