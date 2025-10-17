import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <h1>Hi, I'm Preeti Sethi</h1>
        <p>Full Stack Developer | React.js | Node.js | MongoDB</p>
        <a href="#contact" className="btn">Hire Me</a>
      </div>
      <div className="hero-image">
        <img src="/preeti.jpg" alt="Preeti" />
      </div>
    </section>
  );
};

export default Home;
