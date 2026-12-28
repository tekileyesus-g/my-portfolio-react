function Projects() {
  return (
    <section className="tekiProjectsSection" id="projects">
      <div className="tekiProjectsHeading">
        <p className="firstChild">THIS YEAR WORK</p>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p className="lastChild">
          A collection of practical projects that showcase my development
          journey and problem-solving skills.
        </p>
      </div>

      <div className="tekiProjectsContainer">
        <div className="tekiProjectCard">
          <div className="tekiProjectImage">
            <img
              src="images/freshExamNotes.png"
              alt="FreshExamNotes project preview"
            />
            <span className="tekiProjectStatus">ON THE WAY</span>
          </div>

          <div className="tekiProjectContent">
            <p className="tekiProjectCategory">FULL-STACK DEVELOPMENT</p>
            <h3>FreshExamNotes</h3>
            <p className="tekiNoteProjectCategory">
              A platform for managing and publishing academic notes with
              role-based access for administrators, coordinators, and students.
            </p>

            <div className="tekiProjectTags">
              <span>React</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>Database</span>
            </div>

            <div className="tekiProjectLink">
              <a
                href="https://github.com/tekileyesus-g/FreshExamNotes"
                target="_blank"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <div className="tekiProjectCard">
          <div className="tekiProjectImage">
            <img
              src="images/backendApi.png"
              alt="Personal Schedule Management project preview"
            />
            <span className="tekiProjectStatus">Backend Project</span>
          </div>

          <div className="tekiProjectContent">
            <p className="tekiProjectCategory">BACKEND DEVELOPMENT</p>
            <h3>Personal Schedule Management API</h3>
            <p className="tekiNotProjectCategory">
              A RESTful API for organizing daily tasks, managing categories,
              setting priorities, and tracking daily task summaries.
            </p>

            <div className="tekiProjectTags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>REST API</span>
            </div>

            <div className="tekiProjectLink">
              <a
                href="https://github.com/tekileyesus-g/personal-schedule-api"
                target="_blank"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <div className="tekiProjectCard">
          <div className="tekiProjectImage">
            <img
              src="images/ecommerce.png"
              alt="E-commerce React project preview"
            />
            <span className="tekiProjectStatus">Learning Project</span>
          </div>

          <div className="tekiProjectContent">
            <p className="tekiProjectCategory">FRONTEND DEVELOPMENT</p>
            <h3>E-commerce React Project</h3>
            <p>
              A learning project focused on building an e-commerce experience
              with reusable React components, routing, checkout, orders,
              tracking, and API integration.
            </p>

            <div className="tekiProjectTags">
              <span>React</span>
              <span>JavaScript</span>
              <span>React Router</span>
              <span>API Integration</span>
            </div>

            <div className="tekiProjectLink">
              <a
                href="https://github.com/tekileyesus-g/ecommerce-project"
                target="_blank"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
