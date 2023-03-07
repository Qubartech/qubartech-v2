import Image from "next/image";
import React from "react";
import WebImg from "../../assets/images/gif/Web-design-5.gif";

export default function WebSec() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        <div>
          <h1>Web & Mobile Development</h1>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Exercitationem repellendus perferendis quae fuga commodi officiis
            soluta cumque dolor nobis odit, vel omnis nostrum ex impedit cum,
            consequuntur illum cupiditate. Aliquam!
          </div>
        </div>
        <div>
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
