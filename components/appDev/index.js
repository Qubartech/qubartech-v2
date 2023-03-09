import Image from "next/image";
import React from "react";
import { Zoom } from "react-awesome-reveal";
import AppDevImg from "../../assets/images/gif/appDev.gif";
import Title from "../title";
import ListButton from "./../listButton";

export default function AppDev(props) {
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 items-center gap">
        <div className="order-last xl:order-first">
          <Zoom triggerOnce>
            <Image
              src={AppDevImg}
              alt="webDevs"
              height="0"
              width="0"
              className="w-full"
            />
          </Zoom>
        </div>
        <div className="text-center lg:text-left">
          <Title title="App Development" />
          <div className="my-4 text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Exercitationem repellendus perferendis quae fuga commodi officiis
            soluta cumque dolor nobis odit, vel omnis nostrum ex impedit cum,
            consequuntur illum cupiditate. Aliquam!
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 place-items-center">
            <ListButton buttonName="kotlin Development" />
            <ListButton buttonName="Java Development" />
            <ListButton buttonName="Xml/Jetpack compose" />
            <ListButton buttonName="Material Design" />
            <ListButton buttonName="Secure and Robust" />
            <ListButton buttonName="Testing" />
          </div>
        </div>
      </div>
    </>
  );
}
