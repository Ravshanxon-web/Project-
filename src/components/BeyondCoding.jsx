
import "./BeyondCoding.css";

function BeyondCoding() {
  const activities = [
    {
      number: "01",
      title: "Frontend Development Instructor",
      description: "Making JavaScript and React approachable.",
    },
    {
      number: "02",
      title: "Student mentoring",
      description: "Guidance, feedback, and the confidence to grow.",
    },
    {
      number: "03",
      title: "Practical project-based learning",
      description: "Real briefs. Real challenges. Real progress.",
    },
    {
      number: "04",
      title: "Technical knowledge sharing",
      description: "Because what we learn is better when shared.",
    },
  ];

  return (
    <section className="beyond-coding" id="beyond-coding">
      <div className="beyond-left">
        <span className="beyond-label">05 / GROWING TOGETHER</span>

        <h2>Beyond Coding</h2>

        <h3>
          Good developers build.
          <br />
          Great communities share.
        </h3>

        <p className="beyond-description">
          Helping the next generation turn curiosity into confidence,
          one project at a time.
        </p>

        <div className="beyond-stat">
          <span>100+</span>
          <p>
            students mentored.
            <br />
            Countless possibilities.
          </p>
        </div>
      </div>

      <div className="beyond-right">
        {activities.map((activity) => (
          <div className="beyond-item" key={activity.number}>
            <span className="beyond-number">{activity.number}</span>

            <div>
              <h4>{activity.title}</h4>
              <p>{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BeyondCoding;
