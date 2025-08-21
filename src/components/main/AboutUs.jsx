import React from "react";
import Description from "./aboutUs/Description";
import Activities from "./aboutUs/Activities";
import PhotoIntro from "./aboutUs/PhotoIntro";
import WeOffer from "./aboutUs/WeOffer";

function AboutUs(props) {
  return (
    <div>
      <h2>ВСЕСВІТ — більше, ніж просто навчання</h2>
      <Description />
      <Activities />
      <PhotoIntro />
      <WeOffer />

    </div>
  );
}

export default AboutUs;
