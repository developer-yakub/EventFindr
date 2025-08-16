import Carousel from "@/components/ui/Home/Carousel";
import Footer from "@/components/ui/Home/Footer";
import Navbar from "@/components/ui/Home/Navbar";
import ActivitiesSlider from "@/components/ui/Home/RecomendedActivities";
import ConventionsSlider from "@/components/ui/Home/RecomendedConventions";
import EventSlider from "@/components/ui/Home/RecomendedEvents";
import RecomendedPlaygrounds from "@/components/ui/Home/RecomendedPlaygrounds";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <Carousel />
      <RecomendedPlaygrounds />
      <EventSlider />
      <ActivitiesSlider />
      <ConventionsSlider />
      <Footer />
    </div>
  );
};

export default page;
