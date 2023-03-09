import { Button } from "@material-tailwind/react";
import Image from "next/image";
import React from "react";
import Img from "../../assets/images/business-5840871_1280.webp";

export default function Header(props) {
  return (
    <>
      <div className="grid lg:grid-cols-12 grid-col-2 lg:h-[calc(100vh-100px)] overflow-hidden">
        <div className="lg:col-span-7 flex items-center lg:w-[460px] text-center lg:text-left mb-4">
          <div className="flex items-center md:items-start flex-col">
            <div className="text-[30px] font-medium">
              Qubartech is for a more secure environment
            </div>
            <p className="py-5">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquam
              reprehenderit ut laudantium quia qui nam quasi, tenetur corporis
              deserunt eos suscipit exercitationem, quas nobis. Ullam impedit
              quisquam sed voluptatum id.
            </p>

            <Button className="flex items-center gap-3 bg-mainColor">Learn more</Button>
          </div>
        </div>
        <div className="lg:col-span-5 flex items-center my-9 lg:my-0">
          <Image src={Img} alt="sad" width={0} height={0} className="w-auto" />
        </div>
      </div>
    </>
  );
}
