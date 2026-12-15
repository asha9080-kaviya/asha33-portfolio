import {
  FaChartLine,
  FaCheckCircle,
  FaClipboardCheck,
  FaFolderOpen,
  FaUserGraduate,
  FaUsers,
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

const featureIcons = [
  <FaUserGraduate key="student" />,
  <FaUsers key="faculty" />,
  <FaClipboardCheck key="attendance" />,
  <FaChartLine key="progress" />,
];

function Projects() {
  return (
    <section id="projects" className="section-block section-projects">
      <div className="container">
        <SectionHeading
          eyebrow="Academic Project"
          title="Projects"
          subtitle="Full-stack academic web application built to organize and monitor student progress."
        />

        {profileData.projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-banner">
              <div>
                <div className="project-badge">
                  <FaFolderOpen />
                  <span>Featured Project</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
              </div>

              <div className="tech-stack-list" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <span className="tech-pill" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-body">
              <ul className="project-overview-list">
                {project.description.map((point) => (
                  <li className="project-overview-item" key={point}>
                    <FaCheckCircle className="check-icon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="project-features-grid">
                {project.features.map((feature, index) => (
                  <div className="feature-box" key={feature.title}>
                    <h4>
                      <span style={{ color: 'var(--lavender-light)' }}>
                        {featureIcons[index]}
                      </span>
                      <span>{feature.title}</span>
                    </h4>
                    <ul>
                      {feature.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="implementation-box">
                <h4>Technical Implementation</h4>
                <div className="implementation-tags">
                  {project.implementation.map((step) => (
                    <span className="implementation-tag" key={step}>
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
