import React from "react";
import Navbar from "../../portfoliocomponent/Navbar";
import HeroSection from "../../portfoliocomponent/HeroSection";
import HeaderSection from "../../portfoliocomponent/HeaderSection";
import TestimonialsSection from "../../portfoliocomponent/TestimonialsSection";
import GallerySection from "../../portfoliocomponent/GallerySection";
import PolicySection from "../../portfoliocomponent/PolicySection";
import WorkSection from "../../portfoliocomponent/WorkSection";
import Footer from "../../portfoliocomponent/Footer";

function Portfolio() {
  return (
    <div className="scroll-smooth overflow-y-auto scrollbar-hide bg-white">
      <Navbar />
      <HeroSection />
      <HeaderSection />
      <TestimonialsSection />
      <GallerySection />
      <PolicySection />
      <WorkSection />
      <Footer />
    </div>
  );
}

export default Portfolio;
