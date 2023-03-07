import Image from "next/image";
import React from "react";
import WebImg from "../../assets/images/gif/Web-design-5.gif";
import ListButton from "../listButton";
import Title from "../title";

export default function WebSec() {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 items-center">
        <div className="text-center  lg:text-left">
          <Title title="Web & Mobile Development" />
          <div className="my-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Exercitationem repellendus perferendis quae fuga commodi officiis
            soluta cumque dolor nobis odit, vel omnis nostrum ex impedit cum,
            consequuntur illum cupiditate. Aliquam!
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 place-items-center">
            <ListButton buttonName="Responsive Design" />
            <ListButton buttonName="UI / UX Design" />
            <ListButton buttonName="Javascript Web Development" />
            <ListButton buttonName="React Web Development" />
            <ListButton buttonName="Next Web Development" />
            <ListButton buttonName="Node Web Development" />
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
