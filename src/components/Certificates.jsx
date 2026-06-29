import "./Certificates.css";

import cert1 from "../assets/cert1.jpeg";
import cert2 from "../assets/cert2.jpeg";
import cert3 from "../assets/cert3.jpg";
import cert4 from "../assets/cert4.jpg";

const certificates = [
  {
    title: "International Research Symposium",
    year: "2026",
    image: cert1,
  },
  {
    title: "Cyber Forensics Workshop",
    year: "2025",
    image: cert2,
  },
  {
    title: "Certificate of Recognition",
    year: "2025",
    image: cert3,
  },
  {
    title: "Excel Mastery",
    year: "2025",
    image: cert4,
  },
];

export default function Certificates() {
  return (
    <section className="certificates" id="certificates">
      <div className="certificate-container">

        <div className="cert-heading">

          <p>// CERTIFICATES</p>

          <h2>
            My <span>Certificates</span>
          </h2>

          <div className="heading-line"></div>

          <h4>
            A collection of my achievements, workshops and certifications.
          </h4>

        </div>

        <div className="certificate-grid">

          {certificates.map((cert, index) => (

            <div className="certificate-card" key={index}>

              <div className="certificate-image">

                <img src={cert.image} alt={cert.title} />

                <div className="certificate-overlay">

                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-btn"
                  >
                    🔍 View Certificate
                  </a>

                </div>

              </div>

              <div className="certificate-info">

                <h3>{cert.title}</h3>

                <span>{cert.year}</span>

              </div>

            </div>

            

          ))}
          
          <div className="more-certificates">
    <p>🏆 More Achievements Coming Soon</p>
</div>

        </div>

      </div>
    </section>
  );
}