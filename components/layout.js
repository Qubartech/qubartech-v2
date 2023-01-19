import React from "react";
import Footer from "./footer/footer";
import Navbar from "./navigation/navbar";

export default function Layout({ children }) {
  return (
    <>
      <div>
        <Navbar />
        <div className="py-4 px-12 container mt-20">{children}</div>
        <Footer />
      </div>
    </>
  );
}
