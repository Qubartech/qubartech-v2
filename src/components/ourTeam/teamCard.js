'use client'
import Image from "next/image";
import React from "react";
import { Slide } from "react-awesome-reveal";
import BorderBeam from "@/components/magicui/border-beam";

export default function TeamCard({member}) {
  const {name, position, image} = member || {};
  const defaultImage = "https://i.ibb.co/phyw7q8/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-free-vector.jpg";
  
  return (
    <>
      <Slide direction="up" cascade triggerOnce damping="0.9" className="h-full">
        <div className="group relative bg-white dark:bg-slate-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-slate-800 flex flex-col h-full">
          <BorderBeam size={180} duration={20} delay={0} />
          {/* Image Container */}slate-8
          <div className="relative h-56 sm:h-64 md:h-72 w-full overflow-hidden bg-gray-100 dark:bg-gray-700 flex-shrink-0">
            <Image
              src={image || defaultImage}
              alt={`${name} - ${position}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              priority={false}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          
          {/* Content */}
          <div className="p-4 sm:p-5 md:p-6 text-center flex-grow flex flex-col justify-center">
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 group-hover:text-mainColor dark:group-hover:text-mainColor transition-colors line-clamp-2">
              {name}
            </h3>
            <p className="text-xs sm:text-sm md:text-base font-medium text-mainColor dark:text-mainColor/90 line-clamp-2">
              {position}
            </p>
          </div>
          
          {/* Bottom accent bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mainColor to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        </div>
      </Slide>
    </>
  );
}
