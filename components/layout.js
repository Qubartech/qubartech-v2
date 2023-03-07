import React from "react";
import Footer from "./footer/footer";
import Navbar from "./navigation/navbar";

export default function Layout({ children }) {
  return (
    <>
      <div>
        <Navbar />
        <div className="py-4 lg:px-32 px-5 font-Poppins dark:text-white bg-gray-50 dark:bg-[#111827] transition-all overflow-hidden">
          <div className="container mx-auto mt-20">{children}</div>
        </div>
        <Footer />
      </div>
    </>
  );
}
