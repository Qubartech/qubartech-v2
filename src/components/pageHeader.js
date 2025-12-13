import React from "react";
// import Img from "../assets/images/headerbg.jpg";
import PageLayout from "./pageLayout";

export default function PageHeader({ title, des }) {
  return (
    <>
      <div className="h-44 lg:h-56 overflow-hidden bg-[url('../assets/images/headerbg.jpg')]">
        <div className="flex items-center justify-center backdrop-blur-sm bg-[#0b1327]/50 h-full w-full text-white">
          {/* <Image src={Img} width={0} height="120px" alt="qubartech header" /> */}
          <PageLayout>
            <div className="z-10 flex items-center justify-center flex-col">
              <div className="text-3xl lg:text-5xl font-bold capitalize">{title || "title"}</div>
              <div className="mt-3 text-sm text-gray-400">
                {des || "Lorem ipsum dolor, sit amet "}
              </div>
            </div>
          </PageLayout>
        </div>
      </div>
    </>
  );
}
