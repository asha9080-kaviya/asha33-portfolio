import {
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJava,
  FaPython,
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

const iconMap = {
  python: <FaPython />,
  java: <FaJava />,
  html: <FaHtml5 />,
  css: <FaCss3Alt />,
  sql: <FaDatabase />,
};

function Skills() {
  return (
    <section id="skills" className="section-block section-skills">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical Skills"
          subtitle="Core programming, frontend, and database skills grouped by category."
        />

        <div className="skills-categories">
          {profileData.skills.map((group) => (
            <article className="skill-category-card" key={group.category}>
              <h3 className="skill-category-title">{group.category}</h3>
              <div className="skill-items-list">
                {group.items.map((skill) => (
                  <div className="skill-item-card" key={skill.name}>
                    <span className="skill-icon-box" aria-hidden="true">
                      {iconMap[skill.iconKey]}
                    </span>
                    <span className="skill-item-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
