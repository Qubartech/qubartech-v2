"use client";
import React from "react";
import Title from "./../title";
import FeedbackSlider from "./feedbackSlider";

export default function ClientFeedBack(props) {
  return (
    <>
      <div className="gap">
        <Title title="Client feedback" className="text-center" />
        <div className="my-9">
          <FeedbackSlider />
        </div>
      </div>
    </>
  );
}
