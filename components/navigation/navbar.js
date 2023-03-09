import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "../../assets/images/logo_circle.svg";
import { menuList } from "./menuList";

export default function Navbar(props) {
  return (
    <>
      <div className="backdrop-blur-xl bg-white/60 dark:bg-[#0b1327]/70 w-full top-0 left-0 fixed z-50 py-4 px-5 lg:px-32 transition-all duration-200 border-b-2 border-inherit dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Image src={Logo} alt="logo" width={0} height={0} className="w-9" />
            <div className="ptSans text-2xl lg:text-2xl font-medium ml-2">
              <span className="text-[#2C3E50] dark:text-white">Qubar</span>
              <span className="text-[#E74C3C]">Tech</span>
            </div>
          </div>
          <div className="flex gap-4">
            {menuList.map((menu, idx) => (
              <Link
                href={menu.link}
                key={idx}
                className="capitalize font-medium text-gray-600 hover:text-mainColor"
              >
                {menu.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
