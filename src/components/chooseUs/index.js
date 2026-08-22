"use client";
import React from "react";
import Title from "./../title";
import ChooseUsCard from "./chooseUsCard";

export default function ChooseUs(props) {
  return (
    <>
      <div className="gap">
        <Title title="Why Visionary Teams Choose Qubartech" className="text-center" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-9">
          <ChooseUsCard title="AI & Software Deployments" amount="140" />
          <ChooseUsCard title="Happy Global Clients" amount="50" />
          <ChooseUsCard title="Active Engineering Pods" amount="12" />
          <ChooseUsCard title="Client Satisfaction Rate" amount="99.2%" />
        </div>
      </div>
    </>
  );
}
