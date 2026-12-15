import {
  FaBriefcase,
  FaCode,
  FaGraduationCap,
  FaLaptopCode,
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';
import '../styles/Sections.css';

const focusHighlights = [
  {
    icon: <FaGraduationCap />,
    title: 'Computer Science Foundation',
    text: 'B.Sc. Computer Science undergraduate (2024–2027) with CGPA 8 up to 4th semester.',
  },
  {
    icon: <FaCode />,
    title: 'Programming Knowledge',
    text: 'Skilled in Python Programming, Java Basics, HTML, CSS, and SQL.',
  },
  {
    icon: <FaBriefcase />,
    title: 'Internship Experience',
    text: 'Full Stack Development Intern at Besant Technologies.',
  },
  {
    icon: <FaLaptopCode />,
    title: 'Academic Project Experience',
    text: 'Built Student Academic Activity & Progress Tracker with Flask and MySQL.',
  },
];

function About() {
  return (
    <section id="about" className="section-block section-about">
      <div className="container">
        <SectionHeading
          eyebrow="Introduction"
          title="About Me"
          subtitle="A concise overview of my academic background, programming skills, and software development experience."
        />

        <div className="about-card">
          <div className="about-paragraphs">
            {profileData.about.summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="about-focus-grid">
            {focusHighlights.map((item) => (
              <div className="about-focus-item" key={item.title}>
                <div className="about-focus-icon">{item.icon}</div>
                <div className="about-focus-text">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
