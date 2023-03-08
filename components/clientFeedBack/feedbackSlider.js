import React from "react";
import Slider from "react-slick";
import FeedbackCard from './feedbackCard';

export default function FeedbackSlider(props) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 5000,
    cssEase: "linear",
  };

  return (
    <>
      <div>
        <Slider {...settings}>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          <div>
            <FeedbackCard />
          </div>
          

        </Slider>
      </div>
    </>
  );
}
