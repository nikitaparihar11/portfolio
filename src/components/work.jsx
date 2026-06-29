import "./work.css";

import coffee from "../assets/coffee.png";
import aamras from "../assets/aamras.png";
import cvd from "../assets/cvd.png";

const projects = [
  {
    title: "Coffee & Croissant",
    image: coffee,
    description:
      "Modern café website built with React featuring an elegant UI, responsive layouts and smooth animations.",
    tech: ["React", "CSS", "JavaScript"],
    live: "https://coffeeandcroissant.netlify.app/",
    github: "https://github.com/nikitaparihar11/coffee-and-croissant",
  },

  {
    title: "Aamras Restaurant",
    image: aamras,
    description:
      "A vibrant mango-themed restaurant website with an engaging menu, beautiful visuals and responsive design.",
    tech: ["React", "CSS", "Responsive"],
    live: "https://aamras-restaurant-project-nikita.netlify.app/",
    github: "https://github.com/nikitaparihar11/aamras-website",
  },

  {
    title: "CVD Dashboard",
    image: cvd,
    description:
      "Interactive cardiovascular disease prediction dashboard developed using Python and Streamlit.",
    tech: ["Python", "Streamlit", "Machine Learning"],
    live: "https://cvd-dashboard-urzgryvhvh3pj9itokthlk.streamlit.app/",
    github: "https://github.com/nikitaparihar11/CVD-Dashboard",
  },
];

export default function Work() {
  return (
    <section className="work" id="work">

      <div className="work-heading">

        <p>// FEATURED PROJECTS</p>

        <h2>
          My <span>Work</span>
        </h2>

        <h4>
          A selection of projects showcasing my skills in frontend development,
          UI design and Python.
        </h4>

      </div>

      <div className="project-grid">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-image">

              <img src={project.image} alt={project.title} />

              <div className="overlay">

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  GitHub
                </a>

              </div>

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tags">
                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}