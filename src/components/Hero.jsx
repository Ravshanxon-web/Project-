
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">HELLO, I'M</p>

        <h1>
          Qosimxonov
          <br />
          <span>Ravshanxon.</span>
        </h1>

        <p className="hero-description">
          Frontend Developer passionate about building
          modern digital experiences.
        </p>

        <div className="hero-buttons">
          <div className="hero-primary">View My Projects ↗</div>
          <div className="hero-secondary">Contact Me</div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-circle">
          <span>R.Q.</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
