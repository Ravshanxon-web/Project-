
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <span className="logo">R.Q.</span>
        <span className="logo-name">Qosimxonov Ravshanxon</span>
      </div>

      <nav className="nav">
        <a href="#home" className="active">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="/Ravshanxon-CV.pdf" className="header-cv" download>
        Download CV <span>↗</span>
      </a>
    </header>
  );
}

export default Header;
