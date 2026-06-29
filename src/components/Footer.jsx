import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <h2>Nikita Parihar</h2>

        <p className="footer-tagline">
          Frontend Developer • UI Designer • React Developer
        </p>

        <div className="footer-socials">

          <a
            href="mailto:nikkiparihar11@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            <FaEnvelope />
          </a>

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

        <button className="back-top" onClick={scrollTop}>
          <FaArrowUp />
        </button>

        <div className="footer-line"></div>

        <p className="footer-credit">
          Made with <span className="heart">❤️</span> by{" "}
          <strong>Nikita Parihar</strong>
        </p>

        <p className="footer-copy">
          © 2026 All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}