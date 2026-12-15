import { FaCertificate } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

function Certifications() {
  return (
    <section id="certificates" className="section-block section-certificates">
      <div className="container">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Completed technical certifications in Java Spring Boot and Spring Data JPA."
        />

        <div className="certificates-grid">
          {profileData.certifications.map((cert) => (
            <article className="certificate-card" key={cert.id}>
              <span className="certificate-icon" aria-hidden="true">
                <FaCertificate />
              </span>

              <div>
                <span className="certificate-org">{cert.organization}</span>
                <h3 className="certificate-title">{cert.title}</h3>
                {cert.fileUrl && !cert.fileUrl.endsWith('.pdf') && (
                  <div className="certificate-preview">
                    <img
                      src={cert.fileUrl}
                      alt={`${cert.organization} - ${cert.title}`}
                    />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
