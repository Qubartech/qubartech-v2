import React from "react";
import Title from "./../title";
import FeedbackSlider from "./feedbackSlider";

export default function ClientFeedBack(props) {
  return (
    <>
      <div>
        <Title title="Client feedback" className="text-center" />
        <div className="my-9">
        <FeedbackSlider />
        </div>
      </div>
    </>
  );
}
