import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { profileData } from '../data/profileData';

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-brand">
              {profileData.name} <span>Portfolio</span>
            </h3>
            <p className="footer-tagline">
              {profileData.role} &bull; {profileData.academicInfo.course} student
              at {profileData.academicInfo.college}.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Navigation</h4>
            <div className="footer-links">
              {profileData.navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Contact Details</h4>
            <div className="footer-contact-list">
              <a
                href={`tel:${profileData.personalInfo.phone}`}
                className="footer-contact-item"
              >
                <FaPhoneAlt className="footer-contact-icon" />
                <span>{profileData.personalInfo.phone}</span>
              </a>
              <a
                href={`mailto:${profileData.personalInfo.email}`}
                className="footer-contact-item"
              >
                <FaEnvelope className="footer-contact-icon" />
                <span>{profileData.personalInfo.email}</span>
              </a>
              <div className="footer-contact-item">
                <FaMapMarkerAlt className="footer-contact-icon" />
                <span>{profileData.personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p>Built with React.js &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
