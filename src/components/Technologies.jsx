
import "./Technologies.css";

function Technologies() {
  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "GitHub",
  ];

  return (
    <section className="technologies" id="technologies">
      <div className="technologies-container">
        <p className="technologies-subtitle">MY SKILLS</p>
        <h2>Technologies I Work With</h2>

        <div className="technologies-list">
          {technologies.map((technology) => (
            <div className="technology-card" key={technology}>
              <span>{technology}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Technologies;
