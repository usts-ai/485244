import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Expertises from "../components/Expertises";
import Team from "../components/Team";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Expertises />
        <Team />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
