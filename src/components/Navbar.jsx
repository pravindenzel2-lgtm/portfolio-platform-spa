function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        Prav<span>Dev.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#projects">Projects</a>
        <a href="#add-project">Add Project</a>
      </div>

      <a href="#projects" className="nav-button">
        Explore Work ↗
      </a>
    </nav>
  )
}

export default Navbar
