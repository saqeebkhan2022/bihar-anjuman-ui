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
import QuickActions from "./QuickActions";
import NewsLetter from "./NewsLetter";

const Home = () => {
  return (
    <>
      <NotificationBar />
      <Hero />
      <NewsLetter />
      {/* <QuickActions /> */}
      <News />
      <LatestEvents />
      <WhoWeAre />

      <ImpactSection />

      <Gallery />
      <Archives />
    </>
  );
};

export default Home;
