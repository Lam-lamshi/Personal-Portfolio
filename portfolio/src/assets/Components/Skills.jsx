import "./Skills.css";
import AOS from 'aos';
import { useEffect } from "react";

export default function Skills() {
  useEffect(() => {
    AOS.init({duration: 1000, once: false});
    return () => AOS.refresh();
  }, []);
  return (
    <section id="skills" data-aos="zoom-in-down" data-aos-duration="1000" aria-labelledby="skills-title">
      <div className="skills-wrapper">
        <div className="skills-header"><h2 id="skills-title">Skills &amp; <span>Technologies</span></h2></div>
        <div className="class">
          <div className="skill-box" data-aos="fade-up" data-aos-delay="0">
            <i className="fas fa-code skill-icon" aria-hidden="true"></i>
            <h3>Programming Languages</h3><p>Python, JavaScript, Java, and Rust. Languages I use and continue to develop through projects and practice.</p>
          </div>
          <div className="skill-box" data-aos="fade-up" data-aos-delay="100">
            <i className="fas fa-laptop-code skill-icon" aria-hidden="true"></i>
            <h3>Frontend Development</h3><p>React, HTML, and CSS. Component-based interfaces, responsive layouts, and accessible interactions.</p>
          </div>
          <div className="skill-box" data-aos="fade-up" data-aos-delay="200">
            <i className="fas fa-server skill-icon" aria-hidden="true"></i>
            <h3>Backend & APIs</h3><p>Python, Flask, REST APIs, and authentication. Connecting interfaces to data and application logic.</p>
          </div>
          <div className="skill-box" data-aos="fade-up" data-aos-delay="300">
            <i className="fas fa-chart-line skill-icon" aria-hidden="true"></i>
            <h3>Data & Optimisation</h3><p>Pandas, SciPy, and Streamlit. Ingredient analysis and budget-aware optimisation in NutriMenu AI.</p>
          </div>
          <div className="skill-box" data-aos="fade-up" data-aos-delay="400">
            <i className="fas fa-cloud skill-icon" aria-hidden="true"></i>
            <h3>Cloud Integrations</h3><p>AWS integrations including Cognito, DynamoDB, S3, and optional Bedrock inference in NutriMenu AI.</p>
          </div>
          <div className="skill-box" data-aos="fade-up" data-aos-delay="500">
            <i className="fas fa-code-branch skill-icon" aria-hidden="true"></i>
            <h3>Tools & Deployment</h3><p>Git, GitHub, Vite, GitHub Pages, and Netlify. Source control, builds, and web deployment.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
