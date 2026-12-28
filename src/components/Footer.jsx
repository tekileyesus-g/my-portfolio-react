function Footer() {
  return (
    <footer className="tekiFooter">
      <div className="tekiFooterContainer">
        <div className="tekiFooterBrand">
          <a href="#home" className="tekiFooterLogo">
            {" "}
            Teki<span>.</span>{" "}
          </a>
          <p>
            Building digital experiences through creativity, curiosity, and
            code.
          </p>
        </div>

        <div className="tekiFooterLinks">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="tekiFooterSocials">
          <h3>Want To Connect With Me</h3>
          <a href="https://github.com/tekileyesus-g" target="_blank">
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/tekileyesus-getachew-7691113b1/"
            target="_blank"
          >
            LinkedIn ↗
          </a>
          <a href="#" target="_blank">
            Instagram ↗
          </a>
          <a href="mailto:gtekileyesus@gmail.com">Email ↗</a>
        </div>
      </div>

      <div className="tekiFooterBottom">
        <p>© 2026 Tekileyesus Getachew. All rights reserved.</p>

        <a href="#home" className="tekiFooterBack">
          {" "}
          Back to Top ↑{" "}
        </a>
      </div>
    </footer>
  );
}
export default Footer;
