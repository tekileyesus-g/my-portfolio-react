
function Navbar() {
  return (
    <header className="headerContainer">
      <nav className="navbarContainer">

        <a href="#home" className="myName">
          Tekileyesus<span>.</span>
        </a>

        <ul className="myLinks">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#contact" className="myButton">
          Let us speak <span>↗</span>
        </a>

      </nav>
    </header>
  );
}

export default Navbar;
