import { useState } from 'react';
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });

  const { personalInfo, socialLinks } = profileData;

  const validate = (values) => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.text) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please correct the highlighted fields before opening your email client.',
      });
      return;
    }

    const composedBody = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(composedBody)}`;

    window.location.href = mailtoUrl;
    setErrors({});
    setStatus({
      type: 'success',
      text: `Your default email application has been triggered to compose an email to ${personalInfo.email}. Please send the message directly from your email client to complete delivery.`,
    });
    setFormData(initialForm);
  };

  return (
    <section id="contact" className="section-block section-contact">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          subtitle="Reach out directly via phone or email, or compose a message using the form below."
        />

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Contact Information</h3>
            <p className="contact-lead">
              Feel free to connect regarding software development opportunities,
              internships, or academic collaborations.
            </p>

            <div className="contact-details-list">
              <a
                href={`tel:${personalInfo.phone}`}
                className="contact-detail-item"
              >
                <span className="contact-detail-icon">
                  <FaPhoneAlt />
                </span>
                <div>
                  <span className="contact-detail-label">Phone</span>
                  <span className="contact-detail-value">
                    {personalInfo.phone}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="contact-detail-item"
              >
                <span className="contact-detail-icon">
                  <FaEnvelope />
                </span>
                <div>
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">
                    {personalInfo.email}
                  </span>
                </div>
              </a>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="social-row">
              <p className="social-row-title">Social Profiles</p>
              <div className="social-badges">
                {socialLinks.linkedin ? (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link-btn"
                  >
                    <FaLinkedin />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <span
                    className="social-placeholder"
                    title="Configure LinkedIn URL in src/data/profileData.js"
                  >
                    <FaLinkedin />
                    <span>LinkedIn (Not added)</span>
                  </span>
                )}

                {socialLinks.github ? (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link-btn"
                  >
                    <FaGithub />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <span
                    className="social-placeholder"
                    title="Configure GitHub URL in src/data/profileData.js"
                  >
                    <FaGithub />
                    <span>GitHub (Not added)</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>Send a Message</h3>
            <p className="contact-lead">
              Fill out the form below to prepare an email in your mail client.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <span className="form-error">{errors.name}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="form-error">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Subject of your message"
                  value={formData.subject}
                  onChange={handleChange}
                />
                {errors.subject && (
                  <span className="form-error">{errors.subject}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && (
                  <span className="form-error">{errors.message}</span>
                )}
              </div>

              {status.text && (
                <div
                  className={`form-alert ${status.type}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                >
                  {status.text}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-primary">
                  <FaPaperPlane />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
