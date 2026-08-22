"use client";
import React from "react";
import Title from "./../title";
import ChooseUsCard from "./chooseUsCard";

export default function ChooseUs(props) {
  return (
    <>
      <div className="gap">
        <Title title="Why Founders & Fast Teams Choose Us" className="text-center" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-9">
          <ChooseUsCard title="Rapid AI MVP Sprint" amount="2-4 Wks" icon="bx-timer" subtitle="Fast Turnaround" />
          <ChooseUsCard title="Founder-Led Dedication" amount="100%" icon="bx-user-check" subtitle="Direct Access" />
          <ChooseUsCard title="Grounded AI Precision" amount="99.8%" icon="bx-check-shield" subtitle="Zero Hallucination" />
          <ChooseUsCard title="Zero Legacy Tech Debt" amount="AI-Native" icon="bx-code-block" subtitle="Modern Architecture" />
        </div>
      </div>
    </>
  );
}
