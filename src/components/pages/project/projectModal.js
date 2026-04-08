import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { PhotoProvider, PhotoView } from "react-photo-view";
import projectList from "./projectList.json";
import { IoIosArrowBack } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "react-photo-view/dist/react-photo-view.css";

function ProjectModal({ setOpen, open, projectId }) {
  const handleClose = () => {
    document.body.classList.remove("overflow-hidden");
    setOpen(false);
  };

  const findProject = projectList.find((project) => project?.id === projectId);

  if (!findProject) return null;

  const {
    name,
    imageSrc,
    category = [],
    link,
    source,
    description,
  } = findProject || {};

  // Normalize imageSrc to an array to support the multi-image feature
  const images = Array.isArray(imageSrc) ? imageSrc : [imageSrc].filter(Boolean);

  if (open) {
    document.body.classList.add("overflow-hidden");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed top-0 right-0 h-full w-full bg-gray-50 dark:bg-[#111827] z-[9999] shadow-lg"
        >
            <div className="h-screen w-full overflow-y-auto">
              <div className="containerCustom max-w-screen-lg py-5 mx-auto px-4 mt-16 md:mt-24">
                {/* Close Button */}
                <button
                  className="mb-5 pl-2 pr-4 py-1.5 rounded-md dark:bg-[#2b3035] bg-gray-200 hover:bg-gray-300 dark:hover:bg-[#27282f] dark:text-white text-gray-700 z-50 flex items-center gap-1 transition-colors"
                  onClick={handleClose}
                >
                  <IoIosArrowBack />
                  Back
                </button>

                {/* Image Section */}
                <div className="overflow-hidden rounded-lg relative select-none bg-gray-100 dark:bg-[#1f2937] aspect-[16/9] sm:aspect-auto sm:h-[60vh] flex items-center justify-center">
                  <PhotoProvider>
                    {images.length > 1 ? (
                      <Swiper
                        navigation
                        modules={[Navigation, Pagination, Autoplay]}
                        className="mySwiper w-full h-full"
                        pagination={{ type: "progressbar" }}
                        loop
                      >
                        {images.map((img, idx) => (
                          <SwiperSlide key={idx} className="!h-full relative flex items-center justify-center">
                            <PhotoView src={img}>
                              <img
                                src={img}
                                alt={`${name} - ${idx + 1}`}
                                className="w-full h-full object-contain cursor-zoom-in"
                              />
                            </PhotoView>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    ) : (
                      images[0] && (
                        <PhotoView src={images[0]}>
                          <img
                            src={images[0]}
                            alt={name}
                            className="w-full h-full object-contain cursor-zoom-in"
                          />
                        </PhotoView>
                      )
                    )}
                  </PhotoProvider>
                </div>

                {/* Content Section */}
                <div className="py-6">
                  <h2 className="text-3xl font-bold capitalize dark:text-white text-gray-900">
                    {name}
                  </h2>

                  <p className="text-base text-gray-700 dark:text-gray-300 mt-4 mb-6 leading-relaxed">
                    {description || "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reprehenderit maiores quasi quod quidem blanditiis culpa, deserunt atque tempore ullam ratione"}
                  </p>

                  {/* Categories */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {category.map((cat, idx) => (
                      <div
                        key={idx}
                        className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-300 capitalize inline-block"
                      >
                        {cat}
                      </div>
                    ))}
                  </div>

                  {/* Links */}
                  {(link || source) && (
                    <div className="mt-6 flex gap-3">
                      {link && (
                        <a href={link} target="_blank" rel="noreferrer">
                          <button className="bg-blue-600 hover:bg-blue-700 text-sm text-white font-medium py-2.5 px-4 rounded-lg inline-flex items-center transition-colors">
                            <span className="mr-2">↗</span>
                            <span>Live Preview</span>
                          </button>
                        </a>
                      )}
                      {source && (
                        <a href={source} target="_blank" rel="noreferrer">
                          <button className="bg-gray-800 hover:bg-gray-900 text-sm text-white font-medium py-2.5 px-4 rounded-lg inline-flex items-center transition-colors">
                            <span className="mr-2">&lt;/&gt;</span>
                            <span>Source Code</span>
                          </button>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
