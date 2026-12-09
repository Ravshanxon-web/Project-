
import "./Gallery.css";

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-heading">
        <p>MY WORK</p>
        <h2>Featured Projects</h2>
        <span>
          A selection of projects that showcase my skills and creativity.
        </span>
      </div>

      <div className="gallery-container">
        <div className="gallery-card">
          <div className="gallery-image image-one">
            <span>01</span>
          </div>
          <h3>Web Development</h3>
          <p>Modern and responsive website design.</p>
        </div>

        <div className="gallery-card">
          <div className="gallery-image image-two">
            <span>02</span>
          </div>
          <h3>UI / UX Design</h3>
          <p>Clean and creative user interfaces.</p>
        </div>

        <div className="gallery-card">
          <div className="gallery-image image-three">
            <span>03</span>
          </div>
          <h3>Frontend Projects</h3>
          <p>Interactive digital experiences.</p>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
