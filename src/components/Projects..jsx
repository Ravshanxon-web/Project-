
import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Book Market",
      description: "A modern online bookstore built with React.",
      category: "Web Development",
    },
    {
      number: "02",
      title: "Fast Food",
      description: "A food ordering website with a modern interface.",
      category: "Web Development",
    },
    {
      number: "03",
      title: "Portfolio Website",
      description: "A personal portfolio website showcasing my work.",
      category: "Personal Project",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="projects-subtitle">MY WORK</p>
        <h2>Selected Works</h2>

        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <span className="project-number">{project.number}</span>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
