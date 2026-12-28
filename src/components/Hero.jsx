
function Hero() {
  return (
    <section className="tekiHeroSection" id="home">
      <div className="tekiHeroContainer">

        <div className="tekiHeroContent">

          <p className="tekiHeroGreeting">
            HELLO THERE, I'M
          </p>

          <h1>
            Tekileyesus
            <span>Getachew</span>
          </h1>

          <p className="tekiHeroDescription">
            I'm a passionate Software Engineering student at
            Jimma University who enjoys building web applications,
            exploring backend technologies, and transforming
            ideas into practical solutions. I'm continuously
            learning and growing through hands-on projects
            and coding.
          </p>

          <div className="tekiHeroBtns">

            <a href="#contact" className="tekiHireMeBtn">
              Hire Me <span>↗</span>
            </a>

            <a href="#" className="tekiCVBtn">
              Download CV <span>↗</span>
            </a>

          </div>
        </div>

        <div className="tekiHeroImage">
          <img
            src="/images/profile.png"
            alt="Tekileyesus Getachew"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
