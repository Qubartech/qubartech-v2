"use client"
import React from "react";
import Title from "./../title";
import ChooseUsCard from "./chooseUsCard";

export default function ChooseUs(props) {
  return (
    <>
      <div className="gap">
        <Title title="Why you Choose Us" className="text-center" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-9">
          <ChooseUsCard title="Completed Projects" amount="450"/>
          <ChooseUsCard title="Happy clients" amount="150"/>
          <ChooseUsCard title="Ongoing Projects" amount="50"/>
          <ChooseUsCard title="Winning Awards" amount="20"/>
        </div>
      </div>
    </>
  );
}
