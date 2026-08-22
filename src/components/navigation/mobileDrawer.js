import { Drawer } from "@mui/material";
import Box from "@mui/material/Box";
import Link from "next/link";
import React from "react";
import useWindowDimensions from "../../hook/getWindowDimensions";
import { menuList } from "./menuList";

export default function MobileDrawer({ setSidebar, isOpen }) {
  const { width } = useWindowDimensions();

  const closeSidebar = () => {
    setSidebar(false);
  };

  const toggleDrawer = (open) => (event) => {
    if (event && event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }
    setSidebar(open);
  };

  return (
    <>
      {width < 1024 && (
        <Drawer anchor="right" open={isOpen} onClose={toggleDrawer(false)}>
          <Box
            sx={{ width: 280 }}
            role="presentation"
            onKeyDown={toggleDrawer(false)}
            className="h-full bg-white dark:bg-[#0b1327] text-gray-900 dark:text-white"
          >
            <div className="text-xl pb-4 pt-5 bg-gray-50 dark:bg-[#111827] flex items-center px-5 justify-between font-bold border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-1.5">
                <span>QubarTech</span>
                <span className="text-xs px-2 py-0.5 rounded bg-mainColor text-white font-semibold">AI</span>
              </div>
              <div onClick={closeSidebar} className="cursor-pointer p-1 text-gray-500 hover:text-gray-900 dark:hover:text-white">
                <i className="bx bx-x text-2xl"></i>
              </div>
            </div>

            <div className="overflow-y-auto h-[calc(100%-5rem)] p-4 space-y-1">
              {menuList.map((menu, idx) => (
                <Link
                  href={menu.link}
                  key={idx}
                  onClick={closeSidebar}
                  className={`block px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    menu.isHighlighted
                      ? "bg-mainColor/10 text-mainColor dark:text-emerald-400 border border-mainColor/30"
                      : "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{menu.name}</span>
                    {menu.badge && (
                      <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-mainColor text-white">
                        {menu.badge}
                      </span>
                    )}
                  </div>
                </Link>
              ))}

              <div className="pt-6 mt-4 border-t border-gray-100 dark:border-gray-800">
                <Link
                  href="/contact"
                  onClick={closeSidebar}
                  className="w-full py-3 px-4 rounded-xl font-bold text-center text-xs text-white bg-gradient-to-r from-mainColor to-indigo-600 shadow-md block"
                >
                  Book AI Strategy Call
                </Link>
              </div>
            </div>
          </Box>
        </Drawer>
      )}
    </>
  );
}
