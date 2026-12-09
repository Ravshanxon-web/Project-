
import "./Hero.css";
import image3D from "../assets/3-D.png";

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
        <img src={image3D} alt="3D R.Q. illustration" />
      </div>
    </section>
  );
}

export default Hero;
