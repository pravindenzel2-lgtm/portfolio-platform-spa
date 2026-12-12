function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-label">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </span>

        <h1>
          Building digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </h1>

        <p>
          Welcome to my creative space. Explore my projects, discover
          what I build, and follow my journey through technology and
          innovation.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore Projects ↗
          </a>

          <a href="#add-project" className="secondary-button">
            Add a Project
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="visual-top">
            <span>PORTFOLIO / 2026</span>
            <span>✳</span>
          </div>

          <div className="visual-symbol">P.</div>

          <div className="visual-bottom">
            <span>CREATIVE THINKER</span>
            <span>DEVELOPER</span>
          </div>
        </div>

        <div className="floating-badge">✦ Turning ideas into reality</div>
      </div>
    </section>
  )
}

export default Hero
