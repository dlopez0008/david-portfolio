
import { BriefcaseBusiness, TrendingUp, Database } from "lucide-react";

function Experience() {
  const experiences = [
    {
      company: "LG Electronics",
      role: "Demand Planner",
      department: "Home Appliance Solutions · Supply Chain Management",
      period: "2026",
      icon: TrendingUp,
      description: [
        "Analyzed demand forecasts and inventory levels to support Amazon product availability and replenishment planning.",
        "Monitored Home Depot in-stock constraints and identified potential supply and inventory issues.",
        "Evaluated PSI (Production, Sales, and Inventory) data to identify logistics challenges and support nationwide inventory allocation.",
        "Collaborated across regional operations to support demand planning and data-driven supply chain decisions."
      ]
    },
    {
      company: "Sharp Electronics",
      role: "Sales Intern",
      department: "Sales Analytics & Business Operations",
      period: "2025",
      icon: Database,
      description: [
        "Used SAP Business Warehouse (SAP BW) to retrieve sales data and develop Power BI dashboards supporting the broader sales team.",
        "Analyzed competitor pricing and monitored Minimum Advertised Price (MAP) compliance across major retail and e-commerce partners.",
        "Evaluated e-commerce sales performance across platforms including Amazon and eBay to identify business trends and opportunities.",
        "Supported sales operations through pricing research, sell-through analysis, and logistics reporting."
      ]
    }
  ];

  return (
    <section className="experience section-padding" id="experience">
      <div className="section-heading">
        <span className="section-eyebrow">MY PROFESSIONAL JOURNEY</span>
        <h2>
          Work <span className="gradient-text">Experience.</span>
        </h2>
        <p>Applying analytical thinking to real-world business challenges.</p>
      </div>

      <div className="experience-list">
        {experiences.map((job, index) => {
          const Icon = job.icon;

          return (
            <div className="experience-card" key={job.company}>
              <div className="experience-timeline">
                <div className="experience-icon">
                  <Icon size={22} />
                </div>
                {index !== experiences.length - 1 && (
                  <div className="timeline-line"></div>
                )}
              </div>

              <div className="experience-content">
                <div className="experience-top">
                  <div>
                    <h3>{job.role}</h3>
                    <h4>{job.company}</h4>
                    <span>{job.department}</span>
                  </div>
                  <div className="experience-date">{job.period}</div>
                </div>

                <ul>
                  {job.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;
