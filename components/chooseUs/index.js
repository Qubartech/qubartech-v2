import React from "react";
import Title from "./../title";
import ChooseUsCard from "./chooseUsCard";

export default function ChooseUs(props) {
  return (
    <>
      <div className="gap">
        <Title title="Why you Choose Us" className="text-center" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-9">
          <ChooseUsCard />
          <ChooseUsCard />
          <ChooseUsCard />
          <ChooseUsCard />
        </div>
      </div>
    </>
  );
}
