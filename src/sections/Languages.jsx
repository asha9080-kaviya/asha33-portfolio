import { FaLanguage } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

function Languages() {
  return (
    <section id="languages" className="section-block section-languages">
      <div className="container">
        <SectionHeading
          eyebrow="Communication"
          title="Languages"
          subtitle="Languages known with proficiency levels."
        />

        <div className="languages-grid">
          {profileData.languages.map((lang) => (
            <div className="language-card" key={lang.name}>
              <div className="language-left">
                <span className="language-icon" aria-hidden="true">
                  <FaLanguage />
                </span>
                <span className="language-name">{lang.name}</span>
              </div>
              <span className="language-badge">{lang.proficiency}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Languages;
