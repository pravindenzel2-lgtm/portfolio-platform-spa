function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        Prav<span>Dev.</span>
      </a>

      <p>Designed & built with passion. © {new Date().getFullYear()}</p>

      <a href="#home" className="back-to-top">
        Back to top ↑
      </a>
    </footer>
  )
}

export default Footer
