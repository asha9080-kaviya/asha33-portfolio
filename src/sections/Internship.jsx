import { FaBriefcase, FaCheckCircle } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

function Internship() {
  const { internship } = profileData;

  return (
    <section id="internship" className="section-block section-internship">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Internship Experience"
          subtitle="Practical industry training in full stack web application development."
        />

        <article className="internship-card">
          <div className="internship-header">
            <span className="internship-icon" aria-hidden="true">
              <FaBriefcase />
            </span>
            <div>
              <h3 className="internship-role">{internship.position}</h3>
              <p className="internship-org">{internship.organization}</p>
            </div>
          </div>

          <ul className="internship-list">
            {internship.responsibilities.map((item) => (
              <li key={item}>
                <FaCheckCircle className="check-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Internship;
