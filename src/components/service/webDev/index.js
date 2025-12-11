import Image from "next/image";
import React from "react";
import WebImg from "@/assets/images/gif/Web-design-5.gif";
import ListButton from "@/components/listButton";
import Title from "@/components/title";

export default function WebSec() {
  return (
    <>
      <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2">
        <div className="text-center lg:text-left">
          <Title title="Web & Mobile Development" />
          <p className="my-4 text-gray-700 dark:text-gray-300">
            From responsive web apps to high‑performance mobile experiences, we design and ship
            secure, scalable products using modern frameworks and cloud‑native architectures.
          </p>
          <div className="grid grid-cols-1 place-items-stretch gap-4 md:grid-cols-2 md:gap-6">
            <ListButton buttonName="Responsive Design" />
            <ListButton buttonName="UI / UX Design" />
            <ListButton buttonName="JavaScript Development" />
            <ListButton buttonName="React Development" />
            <ListButton buttonName="Next.js Development" />
            <ListButton buttonName="Node.js Development" />
          </div>
        </div>
        <div className="my-9 lg:my-0">
          <Image
            src={WebImg}
            alt="webDevs"
            height="0"
            width="0"
            className="w-full"
          />
        </div>
      </div>
    </>
  );
}
