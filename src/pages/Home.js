import React from "react";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";
import Features from "../components/Features";
import Collaboration from "../components/Collaboration";
import Integrations from "../components/Integrations";
import Footer from "../components/Footer";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Testimonials />
      <Features />
      <Collaboration />
      <Integrations />
      <Footer />
    </div>
  );
};

export default Home;
