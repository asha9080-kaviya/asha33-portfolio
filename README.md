# Asha N — Student Portfolio Website

A responsive, frontend-only student portfolio website built with React.js, Vite, JavaScript (ES6+), CSS3, and React Icons.

## Features

- Sticky responsive navigation bar with smooth scrolling, active section highlighting, and mobile drawer menu
- Home section with illustrative studio portrait placeholder, resume download state handling, and contact shortcut
- About Me, My Profile, Projects, Technical Skills, Education timeline, Internship Experience, Certifications, Achievements & Activities, Languages, and Contact sections
- Interactive four-tab explorer switching between Projects, Skills, Education, and Certificates
- Client-side validated Contact form with `mailto:` email composition and clickable `tel:` / `mailto:` links
- Centralized data management in `src/data/profileData.js`

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Adding Personal Assets

- **Resume PDF:** Place `Asha_N_Resume.pdf` inside `src/assets/resume/` to automatically enable the Download Resume button.
- **Profile Photo:** Replace `src/assets/images/profile.jpg` with an actual portrait photograph if desired.
- **Certificates:** Add certificate image files inside `src/assets/certificates/` and configure matching filenames or links in `src/data/profileData.js`.
- **Social Links:** Update `socialLinks` in `src/data/profileData.js`.
