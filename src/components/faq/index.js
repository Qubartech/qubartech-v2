"use client";
import React from "react";
import Title from "../title";
import Questions from "./questions";

export default function Faq(props) {
  return (
    <>
      <div className="gap">
        <Title title="frequently asked questions" className="text-center mb-7" />
        <Questions />
      </div>
    </>
  );
}
