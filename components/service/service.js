import React from "react";
import Title from "../title";
import ServiceCard from "./serviceCard";

export default function Service(props) {
  return (
    <>
      <div className="gap">
        <Title title="Welcome to Qubartech" className="text-center" />
        <strong className="text-center py-7 text-gray-700 font-medium block">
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
        </strong>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ServiceCard title="Web design" />
          <ServiceCard title="Web development" />
          <ServiceCard title="App development" />
          <ServiceCard title="Digital Marketing" />
        </div>
      </div>
    </>
  );
}
