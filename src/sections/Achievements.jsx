import { FaHandsHelping, FaTrophy } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

const achievementIcons = {
  trophy: <FaTrophy />,
  volunteer: <FaHandsHelping />,
};

function Achievements() {
  return (
    <section id="achievements" className="section-block section-achievements">
      <div className="container">
        <SectionHeading
          eyebrow="Activities"
          title="Achievements & Activities"
          subtitle="Extracurricular leadership, technical participation, and community service."
        />

        <div className="achievements-grid">
          {profileData.achievements.map((item) => (
            <article className="achievement-card" key={item.id}>
              <span className="achievement-icon" aria-hidden="true">
                {achievementIcons[item.iconKey]}
              </span>
              <div>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
