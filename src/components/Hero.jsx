import { ArrowDown, ArrowRight, Download} from "lucide-react";
import { FaGithub } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-label">
          <span className="status-dot"></span>
          DATA SCIENCE · ANALYTICS · TECHNOLOGY
        </div>

        <h1>
          Hi, I'm <span className="gradient-text">David Lopez.</span>
          <br />
          I turn data into
          <br />
          <span className="gradient-text">insights.</span>
        </h1>

        <h2>
          Data Science Graduate Student & Aspiring Data Professional
        </h2>

        <p className="hero-description">
          I'm passionate about using data, statistical modeling, and
          technology to solve real-world problems. I combine academic
          research with hands-on experience in business analytics,
          forecasting, and data-driven decision-making.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            Explore My Work <ArrowRight size={18} />
          </a>

          <a href="#contact" className="btn btn-outline">
            Get In Touch
          </a>

          <a
            href="/resume.pdf"
            className="btn btn-outline"
            download="David_Lopez_Resume.pdf"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/dlopez0008"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub size={20} /> GitHub
          </a>

          <span className="hero-divider">|</span>

          <a href="#about">More About Me</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-center">
          <span>DL</span>
          <div className="hero-center-line"></div>
          <small>DATA / ANALYTICS</small>
        </div>

        <div className="orbit-tag tag-python">Python</div>
        <div className="orbit-tag tag-sql">SQL</div>
        <div className="orbit-tag tag-ml">Machine Learning</div>
        <div className="orbit-tag tag-stats">Statistics</div>
      </div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={17} />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}

export default Hero;
