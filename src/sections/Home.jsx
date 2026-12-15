import {
  FaCode,
  FaDownload,
  FaEnvelope,
  FaGraduationCap,
  FaLaptopCode,
} from 'react-icons/fa';
import profileImage from '../assets/images/profile.jpg';
import { profileData } from '../data/profileData';
import '../styles/Home.css';

function Home() {
  const handleContactScroll = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="home-section">
      <div className="container home-grid">
        <div className="home-content">
          <span className="home-greeting-pill">{profileData.greeting}</span>
          <h1 className="home-name">{profileData.name}</h1>
          <p className="home-title">{profileData.role}</p>
          <p className="home-intro">{profileData.homeIntro}</p>

          <div className="home-actions">
            {profileData.resume.available ? (
              <a
                href={profileData.resume.url}
                download={profileData.resume.fileName}
                className="btn btn-primary"
              >
                <FaDownload />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-disabled"
                disabled
                title={`Add ${profileData.resume.expectedPath} to enable resume download`}
              >
                <FaDownload />
                <span>Download Resume (Unavailable)</span>
              </button>
            )}

            <a
              href="#contact"
              className="btn btn-outline"
              onClick={handleContactScroll}
            >
              <FaEnvelope />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="home-highlights">
            <span className="home-stat-chip">
              <FaGraduationCap />
              <span>{profileData.academicInfo.course}</span>
            </span>
            <span className="home-stat-chip">
              <FaLaptopCode />
              <span>Full Stack Intern</span>
            </span>
            <span className="home-stat-chip">
              <FaCode />
              <span>Python &bull; Java &bull; SQL</span>
            </span>
          </div>
        </div>

        <div className="home-visual">
          <div className="portrait-wrapper">
            <div className="portrait-decor-top" aria-hidden="true" />
            <div className="portrait-decor-bottom" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src={profileImage}
                alt="Illustrative professional studio portrait placeholder for Asha N"
                className="portrait-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
