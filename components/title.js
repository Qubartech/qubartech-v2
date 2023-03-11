import React from "react";

export default function Title({ title, className }) {
  return (
    <>
      <div className={`text-2xl lg:text-3xl font-bold ${className}`}>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 capitalize">
          {title}
        </span>
      </div>
    </>
  );
}
