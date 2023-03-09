import React from "react";
import Title from "../title";
import TeamCard from "./teamCard";

export default function OurTeam(props) {
  return (
    <>
      <div className="gap">
        <div className="mx-auto">
          <div className="mx-auto max-w-full text-center mb-8 lg:mb-7">
            <Title title="Our Amazing Team" className="text-center" />
            {/* <p className="font-light text-gray-500 lg:mb-16 sm:text-xl dark:text-gray-400">
              Explore the whole collection of open-source web components and
              elements built with the utility classes from Tailwind
            </p> */}
          </div>
          <div className="grid gap-4 mb-6 lg:mb-16 md:grid-cols-2 xl:grid-cols-4">
            <TeamCard title="Web design" />
            <TeamCard title="Web development" />
            <TeamCard title="App development" />
            <TeamCard title="Digital Marketing" />
          </div>
        </div>
      </div>
    </>
  );
}
