
  import {
    Mail,
    ArrowUpRight,
  } from "lucide-react";
  
  import { FaGithub, FaLinkedin } from "react-icons/fa";
  function Contact() {
    return (
      <section className="contact section-padding" id="contact">
        <div className="contact-container">
          <span className="section-eyebrow">LET'S CONNECT</span>
  
          <h2>
            Have an opportunity?
            <br />
            <span className="gradient-text">Let's talk.</span>
          </h2>
  
          <p>
            I'm always interested in connecting with professionals,
            discussing data-driven ideas, and exploring opportunities
            in data science, analytics, and technology.
          </p>
  
          <a
            href="mailto:dlopez8@ramapo.edu"
            className="btn btn-primary contact-email"
          >
            <Mail size={19} />
            Get In Touch
            <ArrowUpRight size={17} />
          </a>
  
          <div className="contact-socials">
            <a
              href="https://github.com/dlopez0008"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={19} />
              GitHub
            </a>
  
            <a
              href="https://www.linkedin.com/in/david-lopez-ramapo/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={19} />
              LinkedIn
            </a>
          </div>
        </div>
  
        <footer className="footer">
          <div className="footer-logo">
            DL<span>.</span>
          </div>
  
          <p>Designed & built by David Lopez.</p>
  
          <span>
            © {new Date().getFullYear()} All rights reserved.
          </span>
        </footer>
      </section>
    );
  }
  
  export default Contact;
  