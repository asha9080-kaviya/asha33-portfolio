import { useState } from 'react';
import {
  FaCertificate,
  FaCheckCircle,
  FaCode,
  FaFolderOpen,
  FaGraduationCap,
} from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import { profileData } from '../data/profileData';

const TAB_OPTIONS = [
  { key: 'Projects', label: 'Projects', icon: <FaFolderOpen /> },
  { key: 'Skills', label: 'Skills', icon: <FaCode /> },
  { key: 'Education', label: 'Education', icon: <FaGraduationCap /> },
  { key: 'Certificates', label: 'Certificates', icon: <FaCertificate /> },
];

function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState('Projects');
  const project = profileData.projects[0];

  return (
    <section id="highlights" className="section-block section-highlights">
      <div className="container">
        <SectionHeading
          eyebrow="Interactive Explorer"
          title="Academic & Technical Highlights"
          subtitle="Switch between Projects, Skills, Education, and Certificates to inspect key details in one place."
        />

        <div className="tabs-shell">
          <div className="tabs-bar" role="tablist" aria-label="Portfolio highlights">
            {TAB_OPTIONS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="tab-panel fade-in-panel" key={activeTab} role="tabpanel">
            {activeTab === 'Projects' && (
              <div>
                <h3 style={{ color: 'var(--white)', marginBottom: '10px' }}>
                  {project.title}
                </h3>
                <p style={{ color: 'var(--text-muted-light)', marginBottom: '18px' }}>
                  {project.description[0]} {project.description[1]}
                </p>
                <div className="tab-summary-grid">
                  {project.features.map((feature) => (
                    <div className="tab-mini-card" key={feature.title}>
                      <h4>{feature.title}</h4>
                      <ul>
                        {feature.items.map((item) => (
                          <li
                            key={item}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              marginTop: '6px',
                            }}
                          >
                            <FaCheckCircle
                              style={{ color: 'var(--lavender-light)', flexShrink: 0 }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Skills' && (
              <div className="tab-summary-grid">
                {profileData.skills.map((group) => (
                  <div className="tab-mini-card" key={group.category}>
                    <h4>{group.category}</h4>
                    <ul>
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginTop: '8px',
                          }}
                        >
                          <FaCheckCircle
                            style={{ color: 'var(--lavender-light)', flexShrink: 0 }}
                          />
                          <span>{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Education' && (
              <div className="tab-summary-grid">
                {profileData.education.map((edu) => (
                  <div className="tab-mini-card" key={edu.id}>
                    <h4>{edu.title}</h4>
                    <p style={{ fontWeight: 600, color: '#e2e8f0' }}>
                      {edu.institution}
                    </p>
                    <p style={{ marginTop: '6px' }}>
                      {edu.boardOrUniversity} &bull; {edu.period}
                    </p>
                    <p
                      style={{
                        marginTop: '8px',
                        fontWeight: 700,
                        color: 'var(--lavender-mid)',
                      }}
                    >
                      {edu.result}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Certificates' && (
              <div className="tab-summary-grid">
                {profileData.certifications.map((cert) => (
                  <div className="tab-mini-card" key={cert.id}>
                    <span className="certificate-org">{cert.organization}</span>
                    <h4>{cert.title}</h4>
                    <p>Issued by {cert.organization}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PortfolioTabs;
