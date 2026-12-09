
import "./News.css";
import image3D from "../assets/3-D.png";

function News() {
  return (
    <section className="news">
      <div className="news-content">
        <div className="news-text">
          <p className="news-subtitle">LATEST UPDATE</p>

          <h2>
            Building Digital
            <span> Experiences</span>
          </h2>

          <p className="news-description">
            Exploring modern technologies, creative ideas and
            new opportunities in frontend development.
          </p>

          <div className="news-button">
            Explore More ↗
          </div>
        </div>

        <div className="news-image">
          <img src={image3D} alt="3D illustration" />
        </div>
      </div>
    </section>
  );
}

export default News;
