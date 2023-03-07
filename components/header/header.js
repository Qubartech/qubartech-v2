import Image from "next/image";
import React from "react";
import Img from "../../assets/images/svg/24719203_7000959.svg";

export default function Header(props) {
  return (
    <>
      <div className="grid lg:grid-cols-12 grid-col-6">
        <div className="col-span-5 flex items-center">
          <div>
            <div className="text-[42px] font-bold">
              Qubartech is for a more secure environment
            </div>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquam
              reprehenderit ut laudantium quia qui nam quasi, tenetur corporis
              deserunt eos suscipit exercitationem, quas nobis. Ullam impedit
              quisquam sed voluptatum id.
            </p>
          </div>
        </div>
        <div className="col-span-7">
          <Image src={Img} alt="sad" width={0} height={0} className="w-full" />
        </div>
      </div>
    </>
  );
}
