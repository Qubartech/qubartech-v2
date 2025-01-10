import React from "react";
import { Slide } from "react-awesome-reveal";

export default function ChooseUsCard({ amount, title }) {
  return (
    <>
      <Slide triggerOnce>
        <div className="w-full px-4 py-7 bg-white border border-gray-200 rounded-xl dark:bg-[#1f2937] dark:border-[#1f2937] flex flex-col items-center">
          <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center text-4xl text-mainColor">
            <i className="bx bx-task"></i>
          </div>
          <div className="flex flex-col items-center my-3">
            <h2 className="font-bold text-secColor">{amount}+</h2>
            <div className="text-gray-700 text-md">{title}</div>
          </div>
        </div>
      </Slide>
    </>
  );
}
