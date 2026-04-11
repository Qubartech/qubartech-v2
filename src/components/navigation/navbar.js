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
      <div className="backdrop-blur-xl bg-white/70 dark:bg-[#0b1327]/70 w-full top-0 left-0 fixed z-50 py-4 px-5 lg:px-24 xl:px-32 transition-all duration-200 border-b-2 border-inherit dark:border-gray-700 mx-auto dark:text-white h-20 flex itemes-center">
        <div className="flex items-center justify-between w-full max-w-screen-3xl mx-auto">
          <div className="flex items-center">
            <Image src={Logo} alt="logo" width={0} height={0} className="w-9" />
            <div className="ptSans text-2xl lg:text-2xl font-medium ml-2">
              <Link href="/">
                <span className="text-[#2C3E50] dark:text-white">Qubar</span>
                <span className="text-[#E74C3C]">Tech</span>
              </Link>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="lg:flex gap-4 items-center hidden">
              {menuList.map((menu, idx) => (
                <Link
                  href={menu.link}
                  key={idx}
                  className="capitalize font-medium text-gray-800 hover:text-mainColor dark:text-gray-300 hover:dark:text-mainColor"
                >
                  {menu.name}
                </Link>
              ))}
            </div>

            {loading && (
              <DarkModeSwitch
                checked={theme === "dark" ? true : false}
                onChange={toggleDarkMode}
                size={19}
              />
            )}

            <div className="lg:hidden" onClick={toggleSidebar}>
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
              shadow="0 0 10px #2299DD,0 0 5px #2299DD"
            />
          </div>
        </div>
      </div>
    </>
  );
}
