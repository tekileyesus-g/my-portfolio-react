function Skills() {
  return (
    <section className="tekiSkillsSection" id="skills">
      <div className="tekiSkillsHeading">
        <p className="firstChild">The Technology that I Mastred</p>
        <h2>
          Skills & <span>Technologies</span>
        </h2>
        <p className="tekiSkillsIntro">
          My current strengths and the technologies I am continuously improving.
        </p>
      </div>

      <div className="tekiSkillsContainer">
        <div className="tekiSkillsCard">
          <h3>Current I am good AT</h3>

          <div className="tekiSkillsList">
            <div className="tekiSkillItem">
              <span>JavaScript Development</span>
              <span className="lastChild">Strong</span>
            </div>

            <div className="tekiSkillItem">
              <span>Express.js</span>
              <span className="lastChild">Strong</span>
            </div>

            <div className="tekiSkillItem">
              <span>REST API Development</span>
              <span className="lastChild">Strong</span>
            </div>

            <div className="tekiSkillItem">
              <span>React Fundamentals</span>
              <span className="lastChild">Learning</span>
            </div>

            <div className="tekiSkillItem">
              <span>Database Integration</span>
              <span className="lastChild">Practicing</span>
            </div>

            <div className="tekiSkillItem">
              <span>Practical Project Development</span>
              <span className="lastChild">Practicing</span>
            </div>
          </div>
        </div>

        <div className="tekiSkillsCard">
          <h3>Currently Improving</h3>

          <div className="tekiSkillsList">
            <div className="tekiSkillItem">
              <span className="lastChild">Advanced JavaScript</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild">Data Structures & Algorithms</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild">React Architecture</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild">Advanced Database Design</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild">System Design</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild">Automated Testing</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild"> Deployment & DevOps</span>
            </div>

            <div className="tekiSkillItem">
              <span className="lastChild">Production-quality Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Skills;
