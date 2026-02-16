import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Footer from "./Footer";
import NotificationBar from "./NotificationBar";
import News from "./News";
import LatestEvents from "./LatestEvents";
import WhoWeAre from "./WhoWeAre";
import ImpactSection from "./ImpactSection";
import Gallery from "./Gallery";
import Archives from "./Archives";

const Home = () => {
  return (
    <>
      <NotificationBar />
      <Hero />
      <WhoWeAre />
      <LatestEvents />
      <ImpactSection />
      <News />
      <Gallery />
      <Archives />
    </>
  );
};

export default Home;
