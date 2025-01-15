import React from "react";
import { Slide } from "react-awesome-reveal";

export default function ListButton({ buttonName }) {
  return (
    <>
      <Slide
        className="w-full block"
        cascade
        direction="up"
        damping={0.9}
        triggerOnce
      >
        <button className="px-5 py-2 rounded-3xl shadow-md bg-white w-full flex items-center justify-center xl:justify-start text-gray-700 hover:bg-mainColor hover:text-white duration-500 hover:shadow-md group">
          <i className="bx bxs-badge-check text-lg text-center xl:text-start text-mainColor group-hover:text-white"></i>
          <span className="ml-2 text-md line-clamp-1 text-center xl:text-start capitalize">
            {buttonName || "button"}
          </span>
        </button>
      </Slide>
    </>
  );
}
