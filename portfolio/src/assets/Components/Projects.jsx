import "./Projects.css";


const projectList = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A React portfolio with reusable components, responsive layouts, and a Vite build deployed to GitHub Pages.",
    url: "https://lam-lamshi.github.io/Personal-Portfolio/",
    repo: "https://github.com/Lam-lamshi/Personal-Portfolio",
    icon: "fas fa-laptop-code",
    img: "portfolio.png",
    stack: "React · JavaScript · Vite",
  },
  {
    id: 2,
    title: "Travel Safe",
    description: "A travel discovery website with searchable destination guides, an interactive map, journal articles, and a Web3Forms contact form. Built with JavaScript and a Flask search service.",
    url: "https://lam-lamshi.github.io/Travel-safe/",
    repo: "https://github.com/Lam-lamshi/Travel-safe",
    icon: "fas fa-globe",
    img: "travel-safe.webp",
    stack: "JavaScript · Flask · Leaflet",
  },
  {
    id: 3,
    title: "Kavod Cleaning",
    description: "A cleaning business website built with React, with service pages, responsive navigation, and contact and quote requests delivered through Web3Forms.",
    url: "https://lam-lamshi.github.io/Kavod-cleaning/",
    repo: "https://github.com/Lam-lamshi/Kavod-cleaning",
    icon: "fas fa-broom",
    img: "kavod-cleaning.webp",
    stack: "React · CSS · Web3Forms",
  },
  {
    id: 4,
    title: "Café Flour",
    description: "A café website with a responsive interface, built to present the business and help visitors explore its offering.",
    url: "https://lam-lamshi.github.io/Cafe_Flour/",
    repo: "https://github.com/Lam-lamshi/Cafe_Flour",
    icon: "fas fa-coffee",
    img: "Cafe.png",
    stack: "Responsive web design · GitHub Pages",
  },
  {
    id: 5,
    title: "NutriMenu AI",
    description: "A Python and Streamlit prototype that compares Nigerian meals with plant-based alternatives. Uses Pandas and SciPy for ingredient and budget analysis, with AWS authentication, history, and optional AI integrations.",
    repo: "https://github.com/Lam-lamshi/NutriMenu-AI",
    icon: "fas fa-seedling",
    img: "nutrimenu-ai.svg",
    imageAlt: "NutriMenu AI architecture: Streamlit, SciPy analysis, and AWS integrations",
    stack: "Python · Streamlit · SciPy · AWS",
    note: "Source available · AWS setup required to run",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects" data-aos="fade-up" data-aos-duration="1000">
      <div className="projects-container">

        <div className="projects-header" data-aos="fade-left" data-aos-duration="1000">
          <h2>My Projects</h2>
          <p>Selected projects, the tools behind them, and the code to explore.</p>
        </div>

        <div className="projects-content" data-aos="fade-up" data-aos-duration="1000">
          <div className="projects-text">
            <h3>Check out my work</h3>
            <p>
              Explore my GitHub profile for project source code and implementation details.
            </p>
          </div>

          <div className="projects-visual">
            <div className="projects-right-content">
              <img
                src={`${import.meta.env.BASE_URL}icons8-github-logo.gif`}
                alt="GitHub Logo Animation"
                className="projects-gif"
              />

              <a
                className="projects-github-btn"
                href="https://github.com/Lam-lamshi"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>

        {/* PROJECT GRID */}
          <div className="projects-grid">
            {projectList.map((project, index) => (
            <article key={project.id} className="project-card" data-aos="fade-down" data-aos-duration="1000" data-aos-delay={index * 100}>

              <div className="project-card-top"  data-aos="fade-right" data-aos-duration="1000" data-aos-delay={index * 100}>
                <span className="project-card-badge">
                  Project {project.id}
                </span>
                    <div className="project-image">
                    <img src={`${import.meta.env.BASE_URL}${project.img}`} alt={project.imageAlt || `${project.title} website preview`} loading="lazy" width="640" height="400" />
                  </div>
                <div className="project-icon">
                  <i className={project.icon} aria-hidden="true"></i>
                </div>

                <h3>{project.title}</h3>
              </div>

              <p>{project.description}</p>
              <p className="project-stack">{project.stack}</p>
              {project.note && <p className="project-note">{project.note}</p>}

              <div className="project-links">
                {project.url && (
                  <a className="project-btn primary" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`}>
                    Demo →
                  </a>
                )}
                <a className={`project-btn ${project.url ? "secondary" : "primary"}`} href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code on GitHub`}>
                  Repo →
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
