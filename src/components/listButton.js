import React from "react";
import { Slide } from "react-awesome-reveal";

export default function ListButton({ buttonName }) {
  return (
    <>
      <Slide className="w-full block" cascade direction="up" damping={0.9} triggerOnce>
        <button
          className="group inline-flex w-full items-center justify-center xl:justify-start rounded-3xl border border-gray-200 bg-white/90 px-5 py-2 text-gray-800 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-mainColor hover:text-white hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/70 dark:text-gray-200 dark:hover:bg-emerald-600/90"
        >
          <i className="bx bxs-badge-check text-lg text-mainColor transition-colors group-hover:text-white dark:text-emerald-400" />
          <span className="ml-2 text-md line-clamp-1 capitalize">
            {buttonName || "button"}
          </span>
        </button>
      </Slide>
    </>
  );
}
