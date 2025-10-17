import React from "react";
import "./About.css";

function About() {
  const handleResumeClick = () => {
    // Open resume in a new tab
    window.open("/Preeti Web Developer Resume..pdf", "_blank");
  };

  return (
    <section id="about" className="about">
      <div className="about-wrapper">
        <div className="about-photo">
        
        </div>
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Hello! I'm <span>Preeti Sethi</span>, a passionate{" "}
            <strong>Full Stack Web Developer</strong> with a strong background
            in building responsive and user-friendly web applications using
            <strong> React.js, Node.js, and MongoDB</strong>.
          </p>
          <p>
            I love solving real-world problems with elegant web solutions. My
            goal is to create impactful digital experiences and continuously
            learn new technologies to improve my craft.
          </p>
          <button className="resume-btn" onClick={handleResumeClick}>
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
}

export default About;
