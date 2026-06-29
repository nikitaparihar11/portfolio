import "./Contact.css";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-heading">

          <p>// CONTACT</p>

          <h2>
            Let's <span>Connect</span>
          </h2>

          <div className="heading-line"></div>

          <h4>
            Have an opportunity, a project idea, or simply want to connect?
            I'd love to hear from you.
          </h4>

        </div>

        <div className="contact-wrapper">

          {/* Left Side */}

          <div className="contact-info">

            <div className="info-card">

              <FaEnvelope className="icon" />

              <div>
                <h3>Email</h3>

                <a href="mailto:nikkiparihar11@gmail.com">
                  nikkiparihar11@gmail.com
                </a>
              </div>

            </div>

            <div className="info-card">

              <FaMapMarkerAlt className="icon" />

              <div>

                <h3>Location</h3>

                <p>New Delhi, India</p>

              </div>

            </div>

            <div className="social-links">

              <a
                href="https://github.com/nikitaparihar11"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/nikita-parihar-b084902ab"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right Side */}

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <textarea
              rows="7"
              placeholder="Write your message..."
              required
            ></textarea>

            <button type="submit">

              <FaPaperPlane />

              Send Message

            </button>

          </form>

        </div>

      </div>
    </section>
  );
}