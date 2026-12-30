
import {
    Code2,
    BrainCircuit,
    BarChart3,
    Database,
    BriefcaseBusiness
  } from "lucide-react";
  
  function Skills() {
    const skillCategories = [
      {
        title: "Programming Languages",
        icon: Code2,
        skills: [
          "Python",
          "SQL",
          "R",
          "C++",
          "JavaScript",
          "HTML",
          "CSS"
        ]
      },
      {
        title: "Data Science & Machine Learning",
        icon: BrainCircuit,
        skills: [
          "Pandas",
          "NumPy",
          "Scikit-learn",
          "Xarray",
          "Statistical Modeling",
          "Machine Learning",
          "Time Series Analysis",
          "Forecasting"
        ]
      },
      {
        title: "Data Visualization & Analytics",
        icon: BarChart3,
        skills: [
          "Power BI",
          "Matplotlib",
          "Excel",
          "Data Visualization",
          "Exploratory Data Analysis",
          "Business Intelligence"
        ]
      },
      {
        title: "Databases & Data Tools",
        icon: Database,
        skills: [
          "Advanced SQL",
          "SAP Business Warehouse",
          "Data Cleaning",
          "Data Management",
          "Data Integration"
        ]
      },
      {
        title: "Business & Analytical Skills",
        icon: BriefcaseBusiness,
        skills: [
          "Demand Forecasting",
          "Supply Chain Analytics",
          "Financial Analysis",
          "Quantitative Research",
          "Problem Solving",
          "Data-Driven Decision Making"
        ]
      }
    ];
  
    return (
      <section className="skills section-padding" id="skills">
        <div className="section-heading">
          <span className="section-eyebrow">MY TOOLKIT</span>
          <h2>
            Skills & <span className="gradient-text">Technologies.</span>
          </h2>
          <p>
            Technical tools and analytical capabilities I use
            to transform data into meaningful insights.
          </p>
        </div>
  
        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = category.icon;
  
            return (
              <div className="skill-card" key={category.title}>
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{category.title}</h3>
                </div>
  
                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
  
  export default Skills;
  