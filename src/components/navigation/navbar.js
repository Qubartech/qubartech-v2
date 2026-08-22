"use client";
import Image from "next/image";
import Link from "next/link";
import NextTopLoader from "nextjs-toploader";
import React, { useState } from "react";
import { DarkModeSwitch } from "react-toggle-dark-mode";
import Logo from "../../assets/images/logo_circle.svg";
import useWindowDimensions from "../../hook/getWindowDimensions";
import { menuList } from "./menuList";
import MobileDrawer from "./mobileDrawer";

export default function Navbar({ theme, toggleDarkMode, loading }) {
  const { width } = useWindowDimensions();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <div className="backdrop-blur-xl bg-white/80 dark:bg-[#0b1327]/80 w-full top-0 left-0 fixed z-50 py-3.5 px-5 lg:px-16 xl:px-28 transition-all duration-200 border-b border-gray-200/80 dark:border-gray-800 mx-auto dark:text-white h-20 flex items-center shadow-sm">
        <div className="flex items-center justify-between w-full max-w-screen-3xl mx-auto">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image src={Logo} alt="Qubartech Logo" width={36} height={36} className="w-9 h-9" />
              <div className="ptSans text-2xl font-bold ml-2.5 tracking-tight">
                <span className="text-[#2C3E50] dark:text-white">Qubar</span>
                <span className="text-[#E74C3C]">Tech</span>
                <span className="ml-1 text-xs font-semibold px-1.5 py-0.5 rounded bg-mainColor/15 text-mainColor border border-mainColor/30">
                  AI
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <div className="flex gap-4 items-center">
            <div className="lg:flex gap-4 xl:gap-5 items-center hidden">
              {menuList.map((menu, idx) => (
                <Link
                  href={menu.link}
                  key={idx}
                  className={`capitalize font-semibold text-sm transition-all duration-200 flex items-center gap-1 ${
                    menu.isHighlighted
                      ? "text-mainColor dark:text-emerald-400 px-3 py-1.5 rounded-full bg-mainColor/10 dark:bg-mainColor/20 border border-mainColor/30 hover:bg-mainColor hover:text-white dark:hover:bg-mainColor dark:hover:text-white shadow-sm"
                      : "text-gray-700 hover:text-mainColor dark:text-gray-300 hover:dark:text-mainColor"
                  }`}
                >
                  <span>{menu.name}</span>
                  {menu.badge && (
                    <span className="text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded-full bg-gradient-to-r from-mainColor to-indigo-600 text-white animate-pulse">
                      {menu.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {loading && (
              <div className="pl-2 border-l border-gray-200 dark:border-gray-700">
                <DarkModeSwitch
                  checked={theme === "dark"}
                  onChange={toggleDarkMode}
                  size={19}
                />
              </div>
            )}

            <div className="lg:hidden cursor-pointer" onClick={toggleSidebar}>
              <i className="bx bx-menu-alt-left text-3xl"></i>
            </div>

            <MobileDrawer setSidebar={setSidebarOpen} isOpen={isMounted ? isSidebarOpen : false} />
            <NextTopLoader
              color="#04ba90"
              initialPosition={0.08}
              crawlSpeed={500}
              height={3}
              crawl={true}
              showSpinner={false}
              easing="ease"
              speed={200}
              shadow="0 0 10px #04ba90,0 0 5px #04ba90"
            />
          </div>
        </div>
      </div>
    </>
  );
}
