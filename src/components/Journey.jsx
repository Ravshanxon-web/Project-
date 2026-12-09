
import "./Journey.css";

function Journey() {
  const experiences = [
    {
      year: "2024 — Present",
      title: "Frontend Developer",
      place: "Personal Projects",
      description:
        "Building modern web applications and improving my frontend development skills.",
    },
    {
      year: "2023 — 2024",
      title: "Learning Programming",
      place: "Self Learning",
      description:
        "Learning HTML, CSS, JavaScript and React to build interactive websites.",
    },
  ];

  return (
    <section className="journey" id="journey">
      <div className="journey-container">
        <p className="journey-subtitle">MY EXPERIENCE</p>
        <h2>Professional Journey</h2>

        <div className="journey-list">
          {experiences.map((item, index) => (
            <div className="journey-item" key={index}>
              <span className="journey-year">{item.year}</span>
              <div className="journey-content">
                <h3>{item.title}</h3>
                <h4>{item.place}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
