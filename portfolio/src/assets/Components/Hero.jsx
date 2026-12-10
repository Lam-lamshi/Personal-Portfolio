import './Hero.css';

export default function Hero() {
  const base = import.meta.env.BASE_URL;
  return (
    <section className="hero" id="about" aria-labelledby="hero-title">
      <div className="hero-text">
        <p className="hero-eyebrow"><span aria-hidden="true"></span> SOFTWARE DEVELOPER</p>
        <h1 id="hero-title">Emmanuel<br /><span>Wisdom.</span></h1>
        <p className="hero-description">I build thoughtful interfaces and the logic behind them. A Computer Engineering student working with React, JavaScript, Python, and cloud-connected applications.</p>
        <div className="hero-buttons">
          <a className="hero-button hero-button-primary" href="#projects">Explore my projects <span aria-hidden="true">↗</span></a>
          <a className="hero-button hero-button-secondary" href="#contact">Let’s talk <span aria-hidden="true">→</span></a>
        </div>
        <p className="hero-footnote">Curious by nature. Intentional about what I build.</p>
      </div>
      <div className="hero-portrait">
        <div className="hero-portrait-frame"><img className="hero-image" src={`${base}pic.jpeg`} alt="Emmanuel Wisdom" width="420" height="420" fetchPriority="high" /></div>
        <div className="hero-portrait-caption"><span className="hero-opportunity-dot" aria-hidden="true"></span><span>Open to software engineering opportunities</span></div>
      </div>
    </section>
  );
}
