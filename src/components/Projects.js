import React from "react";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "Recipe Finder App",
      image: "/recipe.jpg",
      description:
        "A React.js app that allows users to search for recipes using an external API based on ingredients.",
      tech: "React.js | API Integration | CSS",
      link: "https://your-recipe-finder-link.com",
      github: "https://github.com/preetisethi/recipe-finder"
    },
    {
      title: "Task Manager ",
      image: "./Task Manager.jpg",
      description:
        "A full-featured food ordering website built with React, Context API, and Node.js backend integration.",
      tech: "React.js | Context API | Node.js",
      
    },
    {
      title: "Portfolio Website",
      image: "/Portfolio.jpg",
      description:
        "A personal portfolio to showcase my projects, skills, and achievements using React and modern UI design.",
      tech: "React.js | CSS | Responsive Design",
     
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="overlay">
                <a href={project.link} target="_blank" rel="noreferrer" className="btn">Live Demo</a>
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline">GitHub</a>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="tech">{project.tech}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
