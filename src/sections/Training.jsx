import { Award } from 'lucide-react';
import './Training.css';

const Training = () => {
  const trainings = [
    {
      title: "Python Development Using OOPS",
      issuer: "CipherSchools",
      date: "2025",
      link: "https://www.cipherschools.com/certificate/preview?id=687f712e7efd6d5090704907",
      description: "Completed training in Python development with a strong focus on Object-Oriented Programming (OOP), problem-solving, and foundational programming concepts.",
      color: "blue"
    },
    {
      title: "Legacy Responsive Web Design V8",
      issuer: "FreeCodeCamp",
      date: "2023",
      link: "https://www.freecodecamp.org/certification/fcc345d8abf-b24c-4757-b839-1e1e485ce2e8/responsive-web-design",
      description: "Learned the basics of web designing including mostly frontend technologies.",
      color: "yellow"
    }
  ];

  return (
    <section id="training" className="section-container training-section">
      <div className="section-title-wrap">
        <span className="marker-label blue">Upping Skills</span>
        <h2 className="section-title">Training</h2>
      </div>

      <div className="training-list">
        {trainings.map((item, index) => (
          <div key={index} className={`neo-box training-item ${item.color}`}>
            <div className="training-icon-wrap">
              <Award size={28} />
            </div>
            <div className="training-content">
              <h3 className="training-title">{item.title}</h3>
              <div className="training-meta">
                <span className="training-issuer">{item.issuer}</span>
                <span className="training-date marker-label white">{item.date}</span>
              </div>
              <p className="training-desc">{item.description}</p>
              <div style={{ marginTop: '1.5rem', display: 'flex' }}>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="neo-button small">Check Here</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Training;
