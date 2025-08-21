import React from "react";
import Hero from "../components/main/Hero";
import Announcements from "../components/main/Announcements";
import News from "../components/main/News";
import AboutUs from "../components/main/AboutUs";
import Cta from "../components/main/CTA";
import Divider from "../components/Divider";


function Main(props) {
  return (
    <div>
      <Hero />
      <Divider />
      <div>
        <Announcements />
        <News />
      </div>
      <AboutUs />
      <Cta />
    </div>
  );
}

export default Main;