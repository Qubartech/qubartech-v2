/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import React, { useEffect, useState } from "react";
import Footer from "./footer/footer";
import Navbar from "./navigation/navbar";
import { useTheme } from "next-themes";

export default function CustomLayout({ children }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const colorTheme = theme === "dark" ? "light" : "dark";

  const toggleDarkMode = () => {
    setTheme(colorTheme);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <div>
        <Navbar theme={theme} toggleDarkMode={toggleDarkMode} loading={mounted} />
        <div className="dark:text-white bg-gray-100 dark:bg-[rgba(26,37,60,0.4)] transition-all overflow-hidden font-Ubuntu">
          <div className="mt-20">{children}</div>
        </div>
        <Footer />
      </div>
    </>
  );
}
