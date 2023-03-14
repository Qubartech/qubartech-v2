import React from "react";
import Footer from "./footer/footer";
import Navbar from "./navigation/navbar";

export default function Layout({ children }) {
  return (
    <>
      <div>
        <Navbar />
        <div className="dark:text-white bg-gray-50 dark:bg-[#111827] transition-all overflow-hidden font-Ubuntu">
          <div className="mt-20">{children}</div>
        </div>
        <Footer />
      </div>
    </>
  );
}
