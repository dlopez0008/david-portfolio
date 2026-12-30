
import { GraduationCap, BriefcaseBusiness, ChartNoAxesCombined } from "lucide-react";

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-heading">
        <span className="section-eyebrow">GET TO KNOW ME</span>
        <h2>
          About <span className="gradient-text">Me.</span>
        </h2>
        <p>A little about my background, experience, and interests.</p>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3>
            Data-driven thinking.
            <br />
            <span className="gradient-text">Real-world impact.</span>
          </h3>

          <p>
            I'm a graduate student in Data Science at Ramapo College of
            New Jersey, with an academic background in Mathematics and
            Statistics. My interests center on data analytics, machine
            learning, statistical modeling, and using technology to
            solve meaningful business problems.
          </p>

          <p>
            Through my professional experience at LG Electronics and
            Sharp Electronics, I've worked with business data,
            forecasting, sales analytics, inventory planning, and
            reporting. These experiences have helped me understand how
            analytical insights can support business decisions and
            improve operations.
          </p>

          <p>
            Outside the classroom and workplace, I enjoy developing
            projects that combine programming, mathematics, and
            real-world datasets. I'm always looking to learn new
            technologies and expand my ability to turn complex data
            into actionable insights.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <div className="about-card-icon">
              <GraduationCap size={25} />
            </div>
            <div>
              <h4>Education</h4>
              <p>Graduate Studies in Data Science</p>
              <span>Ramapo College of New Jersey</span>
            </div>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <BriefcaseBusiness size={25} />
            </div>
            <div>
              <h4>Professional Experience</h4>
              <p>LG Electronics & Sharp Electronics</p>
              <span>Demand Planning · Sales Analytics</span>
            </div>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <ChartNoAxesCombined size={25} />
            </div>
            <div>
              <h4>Areas of Interest</h4>
              <p>Data Science & Business Analytics</p>
              <span>Machine Learning · Forecasting · Statistics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
