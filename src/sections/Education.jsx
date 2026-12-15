import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

function Education() {
  return (
    <section id="education" className="section-block section-education">
      <div className="container">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Academic qualifications and performance across university and school studies."
        />

        <div className="education-timeline">
          {profileData.education.map((edu) => (
            <article className="education-card" key={edu.id}>
              <span className="education-node" aria-hidden="true" />
              <div className="education-top">
                <h3 className="education-title">{edu.title}</h3>
                <span className="education-period">{edu.period}</span>
              </div>
              <p className="education-institution">{edu.institution}</p>
              <div className="education-meta">
                <span>{edu.boardOrUniversity}</span>
                <span className="education-score">{edu.result}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
