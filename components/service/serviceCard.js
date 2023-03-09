import React from "react";
import { Slide } from "react-awesome-reveal";

export default function ServiceCard(props) {
  return (
    <>
      <Slide direction="up" cascade triggerOnce>
        <div className="bg-white shadow-md rounded-xl p-7 flex justify-center flex-col items-center hover:shadow-xl duration-500 hover:cursor-pointer dark:text-black">
          <div className="rounded-full w-12 h-12 bg-gray-100 flex items-center justify-center">
            <i className="fa-sharp fa-solid fa-comments"></i>
          </div>
          <h4 className="py-3">IT Consultancy</h4>
          <p className="text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis ea
            asperiores, sequi cum id
          </p>
        </div>
      </Slide>
    </>
  );
}
