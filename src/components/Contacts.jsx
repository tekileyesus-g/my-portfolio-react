function Contacts() {
  return (
    <section className="tekiContactSection" id="contact">
      <div className="tekiContactHeading">
        <p className="firstChild">LET US CONNECT</p>
        <h2>
          Get In <span>Touch</span>
        </h2>
        <p className="lastChild">
          Have a project idea or an opportunity? I'd love to hear from you. Let
          Us start a conversation.
        </p>
      </div>

      <div className="tekiContactContainer">
        <div className="tekiContactInfo">
          <h3>Let US talk about your next project</h3>
          <p className="tekiContactDescription">
            I am always interested in learning, collaborating, and exploring
            opportunities to build useful digital experiences.
          </p>

          <div className="tekiContactDetails">
            <div className="tekiContactItem">
              <div className="tekiContactIcon">✉</div>
              <div>
                <h4>Email</h4>
                <a href="mailto:gtekileyesus@gmail.com">
                  gtekileyesus@gmail.com
                </a>
              </div>
            </div>

            <div className="tekiContactItem">
              <div className="tekiContactIcon">⌖</div>
              <div>
                <h4>Location</h4>
                <p>Jimma, Ethiopia</p>
              </div>
            </div>

            <div className="tekiContactItem">
              <div className="tekiContactIcon">↗</div>
              <div>
                <h4>Availability</h4>
                <p>Open to learning and collaboration</p>
              </div>
            </div>
          </div>

          <div className="tekiContactSocials">
            <h4>Follow Me</h4>
            <div className="tekiContactSocialLinks">
              <a href="https://github.com/tekileyesus-g" aria-label="GitHub">
                GH
              </a>
              <a
                href="https://www.linkedin.com/in/tekileyesus-getachew-7691113b1/"
                aria-label="LinkedIn"
              >
                IN
              </a>
              <a href="#" aria-label="Instagram">
                IG
              </a>
            </div>
          </div>
        </div>

        <div className="tekiContactFormContainer">
          <form className="tekiContactForm">
            <div className="tekiContactFormRow">
              <div className="tekiContactInputGroup">
                <label for="teki-name">Your Name</label>
                <input
                  type="text"
                  id="teki-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="tekiContactInputGroup">
                <label for="teki-email">Your Email</label>
                <input
                  type="email"
                  id="teki-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="tekiContactInputGroup">
              <label for="teki-subject">Subject</label>
              <input
                type="text"
                id="teki-subject"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="tekiContactInputGroup">
              <label for="teki-message">Your Message</label>
              <textarea
                id="teki-message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="tekiContactSubmit">
              Send Message <span>↗</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Contacts;
