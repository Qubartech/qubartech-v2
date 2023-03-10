import React from "react";
import Footer from "./footer/footer";
import Navbar from "./navigation/navbar";

export default function Layout({ children }) {
  return (
    <>
      <div>
        <Navbar />
        <div className="pb-4 pt-5 lg:px-24 xl:px-32 px-5 font-Poppins dark:text-white bg-gray-50 dark:bg-[#111827] transition-all overflow-hidden">
          <div className="container mx-auto mt-16">{children}</div>
        </div>
        <Footer />
      </div>
    </>
  );
}
