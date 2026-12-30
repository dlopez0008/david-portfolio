import {
  ExternalLink,
  Plane,
  Activity,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Airline Delay Prediction & Analysis",
      category: "DATA SCIENCE / MACHINE LEARNING",
      description:
        "Analyzed domestic U.S. airline departure delays using Bureau of Transportation Statistics data. Applied logistic regression, Markov chains, and Monte Carlo simulation to investigate delay patterns, predictive performance, and operational risk.",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Statistics",
        "Monte Carlo"
      ],
      icon: Plane,
      github: "https://github.com/dlopez0008/Airline_Delay_Project",
      demo: "https://dlopez0008.github.io/Airline_Delay_Project/"
    },
    {
      number: "02",
      title: "Implied Volatility Surface Builder",
      category: "FINANCIAL DATA SCIENCE / QUANTITATIVE ANALYTICS",
      description:
        "Developed an interactive application that analyzes SPY options contracts and constructs implied volatility surfaces. Implemented option pricing calculations and validation procedures to evaluate model accuracy.",
      technologies: [
        "Python",
        "Streamlit",
        "NumPy",
        "Pandas",
        "Options Pricing",
        "Data Visualization"
      ],
      icon: TrendingUp,
      github:
        "https://github.com/dlopez0008/Implied_Volatility_Surface_Builder",
      demo: "https://dlopez-implied-volatility.streamlit.app/"
    },
    {
      number: "03",
      title: "Credit Risk Prediction Dashboard",
      category: "FINANCIAL DATA SCIENCE / MACHINE LEARNING",
      description:
        "Developed a calibrated logistic regression model to estimate borrower default probabilities using loan and borrower characteristics. Built an interactive Streamlit dashboard for evaluating borrower risk, exploring probability estimates, and examining model performance.",
      technologies: [
        "Python",
        "Scikit-learn",
        "Logistic Regression",
        "Streamlit",
        "Pandas",
        "Model Calibration"
      ],
      icon: ShieldCheck,
      github: "https://github.com/dlopez0008/credit-risk-model",
      demo: "https://credit-risk-modeldl.streamlit.app/"
    },
    {
      number: "04",
      title: "Atmospheric Circulation & Energy Markets",
      category: "GRADUATE RESEARCH / TIME SERIES ANALYSIS",
      description:
        "Investigating the relationship between upper atmospheric circulation patterns and energy market dynamics in the Northeast United States using historical atmospheric data, statistical modeling, and time-series methods.",
      technologies: [
        "Python",
        "Xarray",
        "Pandas",
        "SciPy",
        "HMM",
        "Time Series Analysis"
      ],
      icon: Activity,
      github: "https://github.com/dlopez0008"
    }
  ];

  return (
    <section className="projects section-padding" id="projects">
      <div className="section-heading">
        <span className="section-eyebrow">SELECTED WORK</span>
        <h2>
          Featured <span className="gradient-text">Projects.</span>
        </h2>
        <p>
          A collection of projects combining mathematics,
          programming, analytics, and real-world applications.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <div className="project-icon">
                  <Icon size={25} />
                </div>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub size={17} />
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
