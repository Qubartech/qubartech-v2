"use client"
import { Button } from "@material-tailwind/react";
import Image from "next/image";
import React from "react";
import Img from "../../assets/images/business-5840871_1280.webp";
import useWindowDimensions from "./../../hook/getWindowDimensions";
import PageLayout from "../pageLayout";

export default function Header() {
  const { height, width } = useWindowDimensions();

  return (
    <div className="bg-green-50 bg-gradient-to-t from-gray-100 to-green-100 dark:bg-[#161a19] dark:bg-gradient-to-t dark:from-[#111827] dark:to-[#161a19]">
      <PageLayout>
        <div
          className={`grid lg:grid-cols-12 grid-col-2 overflow-hidden ${
            height > 694 && width > 992 && "h-[calc(100vh-100px)]"
          }`}
        >
          <div className="lg:col-span-7 flex items-center xl:max-w-[660px] text-center lg:text-left mb-4">
            <div className="flex items-center lg:items-start flex-col">
              <div className="md:text-[60px] text-[30px] font-light uppercase">
                <span className="text-mainColor font-medium">Qubartech</span> is for
                a more secure environment
              </div>
              <p className="py-6 text-gray-700">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Aliquam reprehenderit ut laudantium quia qui nam quasi, tenetur
                corporis deserunt eos suscipit exercitationem, quas nobis. Ullam
                impedit quisquam sed voluptatum id.
              </p>

              <div className="flex gap-5">
                <Button
                  className="flex items-center gap-3 bg-mainColor"
                  size="lg"
                >
                  Learn more
                </Button>

                <Button
                  className="flex items-center gap-3 text-mainColor border-mainColor"
                  size="lg"
                  variant="outlined"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 flex items-center my-9 lg:my-0">
            <Image
              src={Img}
              alt="sad"
              width={0}
              height={0}
              className="w-auto"
            />
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
