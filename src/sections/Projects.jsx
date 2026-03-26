import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: 'Library Management System',
      description: 'Developed a Library Management System using Python and JSON to efficiently manage book records, track availability, and handle borrowing operations with optimized data storage.',
      tech: ['Python', 'Json'],
      liveLink: 'https://github.com/kavee-ds/LibraryBookTracker',
      githubLink: 'https://github.com/kavee-ds/LibraryBookTracker',
      color: 'pink'
    },
    {
      title: 'Fitlife',
      description: 'A full-stack workout and nutrition recommendation and management solution with AI integration and user dashboard.',
      tech: ['React', 'Node.js', 'MongoDB'],
      liveLink: 'https://fitlife-frontend.vercel.app/',
      githubLink: 'https://fitlife-frontend.vercel.app/',
      color: 'blue'
    },
    {
      title: 'Spotify Dashboard',
      description: 'Developed an interactive Spotify dashboard using Power BI to analyze music trends, track popularity metrics, and visualize key insights such as top artists, genres, and listening patterns.',
      tech: ['PowerBi'],
      liveLink: 'https://drive.google.com/file/d/1lUkDfuq8r471Av2-TeCr1ZzaK-syXwWj/view?usp=sharing',
      githubLink: 'https://drive.google.com/file/d/1lUkDfuq8r471Av2-TeCr1ZzaK-syXwWj/view?usp=sharing',
      color: 'yellow'
    }
  ];

  return (
    <section id="projects" className="section-container projects-section">
      <div className="section-title-wrap">
        <span className="marker-label yellow">Featured Work</span>
        <h2 className="section-title">Projects</h2>
        <p className="handwritten" style={{ marginTop: '1rem' }}>Have developed 10+ projects!</p>
      </div>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="neo-box project-card">
            {/* Placeholder Image Box */}
            <div className={`project-image-placeholder ${project.color}`}>
              <span className="marker-label white project-tag">App Design</span>
            </div>

            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-badge">{t}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.liveLink} className="neo-button small">
                  <ExternalLink size={16} /> Live
                </a>
                <a href={project.githubLink} className="neo-button secondary small">
                  <Github size={16} /> Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
