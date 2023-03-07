import React from "react";

export default function ListButton({ buttonName }) {
  return (
    <>
      <button className="px-5 py-2 rounded-3xl shadow-md bg-white w-full text-left flex items-center">
        <i className="bx bxs-badge-check text-lg"></i>
        <span className="ml-2">{buttonName || "button"}</span>
      </button>
    </>
  );
}
