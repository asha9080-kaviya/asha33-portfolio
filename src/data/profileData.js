const resumeModules = import.meta.glob('../assets/resume/Asha_N_Resume.pdf', {
  eager: true,
  import: 'default',
});

const certificateFiles = import.meta.glob(
  '../assets/certificates/*.{png,jpg,jpeg,webp,pdf}',
  {
    eager: true,
    import: 'default',
  }
);

const resumeUrl = Object.values(resumeModules)[0] || null;

export const profileData = {
  greeting: "Hello, I'm",
  name: 'ASHA N',
  displayName: 'Asha N',
  role: 'Aspiring Software Developer',
  homeIntro:
    'B.Sc. Computer Science undergraduate at Prince Sri Venkateswara Arts and Science College (University of Madras) with foundational programming skills in Python, Java, HTML, CSS, and SQL, hands-on Full Stack Development internship experience, and practical academic web application development.',

  about: {
    summary: [
      'I am a B.Sc. Computer Science student at Prince Sri Venkateswara Arts and Science College, affiliated with the University of Madras (2024–2027), maintaining a CGPA of 8 up to the 4th semester.',
      'With programming knowledge in Python Programming, Java Basics, HTML, CSS, and SQL, I am strongly interested in software development and building structured, user-friendly applications.',
      'Through my Full Stack Development internship at Besant Technologies and my academic project — Student Academic Activity & Progress Tracker — I have gained practical experience across frontend interfaces, backend logic with Python Flask, RESTful API integration, and MySQL database management.',
    ],
  },

  personalInfo: {
    name: 'Asha N',
    phone: '9080350029',
    email: 'ashanarayanasamy33@gmail.com',
    location: 'Chennai, Tamil Nadu',
  },

  academicInfo: {
    course: 'B.Sc. Computer Science',
    college: 'Prince Sri Venkateswara Arts and Science College',
    university: 'University of Madras',
    period: '2024–2027',
    cgpa: '8 (Up to 4th Semester)',
  },

  resume: {
    available: Boolean(resumeUrl),
    url: resumeUrl,
    fileName: 'Asha_N_Resume.pdf',
    expectedPath: 'src/assets/resume/Asha_N_Resume.pdf',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'profile', label: 'My Profile' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'internship', label: 'Internship' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ],

  projects: [
    {
      id: 'student-academic-tracker',
      title: 'Student Academic Activity & Progress Tracker',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'MySQL'],
      description: [
        'Developed a web-based application to centralize and monitor student academic activities.',
        'Created a personalized dashboard for attendance, internal marks, assignments and syllabus completion.',
        'Enabled faculty to update attendance, marks, assignments and syllabus status.',
        'Implemented automatic attendance percentage calculation.',
        'Organized academic records digitally.',
      ],
      features: [
        {
          title: 'Student Dashboard',
          items: [
            'Display academic progress',
            'View internal marks',
            'View assignments',
            'Monitor attendance',
          ],
        },
        {
          title: 'Faculty Management',
          items: [
            'Update student attendance',
            'Manage internal marks',
            'Update assignments',
            'Track syllabus completion',
          ],
        },
        {
          title: 'Attendance Management',
          items: [
            'Calculate attendance percentage automatically',
            'Display attendance information',
          ],
        },
        {
          title: 'Academic Progress',
          items: [
            'Monitor student performance',
            'Organize academic activities',
            'Display progress information',
          ],
        },
      ],
      implementation: [
        'Frontend development',
        'Backend development using Python Flask',
        'MySQL database integration',
        'JavaScript DOM manipulation',
        'Responsive user interface',
        'Academic data management',
      ],
    },
  ],

  skills: [
    {
      category: 'Programming',
      items: [
        { name: 'Python Programming', iconKey: 'python' },
        { name: 'Java Basics', iconKey: 'java' },
      ],
    },
    {
      category: 'Frontend',
      items: [
        { name: 'HTML', iconKey: 'html' },
        { name: 'CSS', iconKey: 'css' },
      ],
    },
    {
      category: 'Database',
      items: [{ name: 'SQL', iconKey: 'sql' }],
    },
  ],

  education: [
    {
      id: 'bsc-cs',
      title: 'B.Sc. Computer Science',
      institution: 'Prince Sri Venkateswara Arts and Science College',
      boardOrUniversity: 'University of Madras',
      period: '2024–2027',
      result: 'Up to 4th Semester CGPA: 8',
    },
    {
      id: 'hsc',
      title: 'HSC (Higher Secondary Certificate)',
      institution: 'Sri VDS Jain Higher Secondary School',
      boardOrUniversity: 'State Board',
      period: '2023–2024',
      result: 'Percentage: 75%',
    },
    {
      id: 'sslc',
      title: 'SSLC (Secondary School Leaving Certificate)',
      institution: 'Sri VDS Jain Higher Secondary School',
      boardOrUniversity: 'State Board',
      period: '2021–2022',
      result: 'Percentage: 85%',
    },
  ],

  internship: {
    organization: 'Besant Technologies',
    position: 'Full Stack Development Intern',
    responsibilities: [
      'Hands-on experience in frontend and backend web development.',
      'RESTful API design and integration.',
      'Practical software development experience.',
    ],
  },

  certifications: [
    {
      id: 'infosys-spring-boot',
      organization: 'Infosys',
      title: 'Basics with Spring Boot',
      fileUrl:
        Object.entries(certificateFiles).find(([path]) =>
          path.toLowerCase().includes('spring_boot')
        )?.[1] || null,
    },
    {
      id: 'infosys-spring-data-jpa',
      organization: 'Infosys',
      title: 'Spring Data JPA with Boot',
      fileUrl:
        Object.entries(certificateFiles).find(([path]) =>
          path.toLowerCase().includes('jpa')
        )?.[1] || null,
    },
  ],

  achievements: [
    {
      id: 'sih',
      title: 'Smart India Hackathon',
      description: 'Participated as Team Leader.',
      iconKey: 'trophy',
    },
    {
      id: 'nss',
      title: 'NSS Volunteer',
      description: 'Participated in public awareness activities.',
      iconKey: 'volunteer',
    },
  ],

  languages: [
    {
      name: 'Tamil',
      proficiency: 'Native',
    },
    {
      name: 'English',
      proficiency: 'Fluent',
    },
  ],

  socialLinks: {
    linkedin: '',
    github: '',
  },
};
