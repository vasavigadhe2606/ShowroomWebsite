import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WelcomeHero from "../components/WelcomeHero";
import "./Home.css";

const Home: React.FC = () => {
  // Build a safe URL to the image inside /public/image
  const bgUrl = `${process.env.PUBLIC_URL}/image/cover.jpg`;

  return (
    <div
      className="home-page"
      style={{
        // gradient overlay + image
        backgroundImage: `linear-gradient(rgba(37,36,34,0.55), rgba(37,36,34,0.55)), url(${bgUrl})`,
      }}
    >
      <Navbar />
      <main className="home-content">
        <WelcomeHero />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
