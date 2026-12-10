
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <span className="contact-label">08 / HAVE SOMETHING IN MIND?</span>

        <h2>
          Let’s Build Something
          <br />
          Great Together
        </h2>

        <div className="contact-content">
          <div className="contact-info">
            <p className="contact-intro">
              Have an interesting project or opportunity? Let's talk.
            </p>

            <div className="contact-detail">
              <span>TELEGRAM</span>
              <a href="#">@jalilovazim ↗</a>
            </div>

            <div className="contact-detail">
              <span>EMAIL / PLACEHOLDER</span>
              <a href="mailto:hello@your-email.com">
                hello@your-email.com
              </a>
            </div>

            <div className="contact-detail">
              <span>ELSEWHERE</span>
              <div className="contact-links">
                <a href="#">GitHub ↗</a>
                <a href="#">LinkedIn ↗</a>
              </div>
            </div>

            <a className="contact-website" href="#">
              azimjonjalilov.uz ↗
            </a>
          </div>

          <form className="contact-form">
            <div className="contact-fields">
              <label>
                Name
                <input type="text" placeholder="Your name" />
              </label>

              <label>
                Email
                <input type="email" placeholder="you@example.com" />
              </label>
            </div>

            <label>
              Message
              <textarea placeholder="Tell me a little about your project..." />
            </label>

            <button type="button">
              Send Message ↗
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
