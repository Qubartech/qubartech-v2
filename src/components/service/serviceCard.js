import React from "react";
import { Slide } from "react-awesome-reveal";

export default function ServiceCard({title}) {
  return (
    <>
      <Slide direction="up" cascade triggerOnce>
        <div className="bg-white shadow-md rounded-xl p-7 flex justify-center flex-col items-center hover:shadow-xl duration-500 hover:cursor-pointer dark:text-black">
          <div className="rounded-full w-16 h-16 bg-gray-100 flex items-center justify-center">
            <i className="fa-sharp fa-solid fa-comments"></i>
          </div>
          <h4 className="pt-3 pb-1">{title}</h4>
          <p className="text-center text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis ea
            asperiores, sequi cum id
          </p>
        </div>
      </Slide>
    </>
  );
}
