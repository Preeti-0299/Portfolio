import React from "react";
import "./Skills.css";

const Skills = () => {
  const skills = [
    { name: "HTML", level: 90, color: "#e34c26" },
    { name: "CSS", level: 85, color: "#264de4" },
    { name: "JavaScript", level: 90, color: "#f0db4f" },
    { name: "React.js", level: 85, color: "#61dafb" },
    { name: "Node.js", level: 80, color: "#68a063" },
    { name: "MongoDB", level: 75, color: "#4db33d" },
  ];

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <h4>{skill.name}</h4>
            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${skill.level}%`, backgroundColor: skill.color }}
              >
                <span className="progress-text">{skill.level}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
