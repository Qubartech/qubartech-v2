import Image from "next/image";
import React from "react";
import AppDevImg from "../../assets/images/gif/appDev.gif";

export default function AppDev(props) {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        <div className="order-last lg:order-first">
          <Image
            src={AppDevImg}
            alt="webDevs"
            height="0"
            width="0"
            className="w-full"
          />
        </div>
        <div>
          <h1>App Development</h1>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Exercitationem repellendus perferendis quae fuga commodi officiis
            soluta cumque dolor nobis odit, vel omnis nostrum ex impedit cum,
            consequuntur illum cupiditate. Aliquam!
          </div>
        </div>
      </div>
    </>
  );
}
