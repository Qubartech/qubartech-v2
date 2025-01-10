import Image from "next/image";
import React from "react";
import AboutImg from "../../assets/images/png/about.png";
import Faq from "./../faq/index";
import HaveQuestion from "./../haveQuestion/index";

export default function AboutPage(props) {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 items-center gap-7 gap">
        <div className="">
          <Image
            src={AboutImg}
            alt="Qubartech About"
            height={0}
            width={0}
            className="w-full"
          />
        </div>
        <div>
          <h1 className="mb-7 text-3xl lg:text-5xl font-bold">
            Take your business to the next level
          </h1>
          QubarTech is a software development company based in Bangladesh run by
          a team of developers with the goal of providing the best software
          solutions for individuals or businesses. We are dedicated and focused
          on developing the best quality and robust software for our local and
          international clients. We are recognized for our great communication
          skills and relationships with our clients. We try to figure out our
          client&apos;s exact problems and needs by asking necessary questions
          regarding the requirements. We don&apos;t just finish project take
          payment and close the deal, we also take responsibility and provide
          support for any future problems and updates.
        </div>
      </div>
      <Faq />
      <HaveQuestion />
    </>
  );
}
