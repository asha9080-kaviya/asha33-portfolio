import {
  FaAward,
  FaBookOpen,
  FaCalendarAlt,
  FaEnvelope,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUniversity,
  FaUser,
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

function Profile() {
  const { personalInfo, academicInfo } = profileData;

  return (
    <section id="profile" className="section-block section-profile">
      <div className="container">
        <SectionHeading
          eyebrow="Snapshot"
          title="My Profile"
          subtitle="Personal contact details and current undergraduate academic information."
        />

        <div className="profile-grid">
          <article className="profile-card">
            <div className="profile-card-header">
              <span className="profile-card-icon">
                <FaUser />
              </span>
              <h3>Personal Information</h3>
            </div>

            <div className="profile-info-list">
              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaUser /> Name
                </span>
                <span className="profile-info-value">{personalInfo.name}</span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaPhoneAlt /> Phone
                </span>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="profile-info-value"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaEnvelope /> Email
                </span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="profile-info-value"
                >
                  {personalInfo.email}
                </a>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaMapMarkerAlt /> Location
                </span>
                <span className="profile-info-value">
                  {personalInfo.location}
                </span>
              </div>
            </div>
          </article>

          <article className="profile-card">
            <div className="profile-card-header">
              <span className="profile-card-icon">
                <FaGraduationCap />
              </span>
              <h3>Academic Information</h3>
            </div>

            <div className="profile-info-list">
              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaBookOpen /> Course
                </span>
                <span className="profile-info-value">{academicInfo.course}</span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaUniversity /> College
                </span>
                <span className="profile-info-value">{academicInfo.college}</span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaUniversity /> University
                </span>
                <span className="profile-info-value">
                  {academicInfo.university}
                </span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaCalendarAlt /> Academic Period
                </span>
                <span className="profile-info-value">{academicInfo.period}</span>
              </div>

              <div className="profile-info-row">
                <span className="profile-info-label">
                  <FaAward /> CGPA
                </span>
                <span className="profile-info-value">{academicInfo.cgpa}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Profile;
