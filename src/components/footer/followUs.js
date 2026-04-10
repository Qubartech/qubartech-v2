import React from "react";

export default function FollowUs({ link, icon }) {
  return (
    <>
      <a href={link || "#"} target="_blank" rel="noreferrer">
        <div className="h-8 w-8 border rounded-full flex items-center justify-center hover:bg-white hover:text-black duration-500">
          <i className={icon}></i>
        </div>
      </a>
    </>
  );
}
