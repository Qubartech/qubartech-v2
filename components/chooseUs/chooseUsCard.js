import React from "react";

export default function ChooseUsCard(props) {
  return (
    <>
      <div className="w-full p-4 bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-400 flex flex-col items-center">
        <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center text-4xl text-mainColor">
          <i className="bx bx-task"></i>
        </div>
        <div className="flex flex-col items-center my-3">
          <h2 className="font-bold text-secColor">400+</h2>
          <div>Happy clients</div>
        </div>
      </div>
    </>
  );
}
