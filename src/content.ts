// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Dilpreet Singh',
  headline: 'Computer Science student working in software and security',
  intro:
    'I am in my final year at Brunel University London, specialising in AI, software engineering and cybersecurity. I build web applications with Python, Java and React, and I am looking for a graduate role starting in 2027.',
  email: 'dilpreetrajput992@gmail.com',
  github: 'https://github.com/dilpreetrajput',
  linkedin: 'https://www.linkedin.com/in/dilpreet-rajput-7a1350196',
};

// Each word must have eight letters: the lock in the opening scene has eight rings.
export const beats = [
  { word: 'SOFTWARE', title: 'Software', text: 'Web applications in Python, Java and React, from the interface through to deployment.' },
  { word: 'SECURITY', title: 'Security', text: 'Authentication, role-based access control and encryption.' },
];

export interface Project {
  name: string;
  visual: string;
  role: string;
  dates: string;
  summary: string;
  stack: string[];
  links?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    name: 'SDG Collaboration Platform',
    visual: 'gallery',
    role: 'Lead front-end developer',
    dates: 'Sep to Dec 2025',
    summary:
      'A React platform for youth-led organisations working on the UN Sustainable Development Goals. I built image and video uploads, responsive galleries and interfaces that follow WCAG accessibility guidelines.',
    stack: ['React', 'CSS Grid', 'WCAG'],
  },
  {
    name: 'TaskFlow',
    visual: 'board',
    role: 'Full-stack developer',
    dates: 'December 2026',
    summary:
      'A secure task board with 3D drag and drop, JWT authentication and encrypted task text. It runs in Docker on Render, with tests in GitHub Actions.',
    stack: ['React', 'TypeScript', 'Three.js', 'Python', 'Flask', 'SQLite', 'Docker'],
    links: [
      { label: 'Open TaskFlow', url: 'https://taskflow-thm7.onrender.com' },
      { label: 'See the code', url: 'https://github.com/dilpreetrajput/taskflow' },
    ],
  },
  {
    name: 'Restaurant Digital Menu',
    visual: 'menu',
    role: 'Lead developer',
    dates: 'Dec 2024 to Feb 2025',
    summary:
      'A Java desktop application for browsing menus and managing stock, with live stock tracking. Awarded a grade A.',
    stack: ['Java', 'JavaFX', 'CSV'],
  },
];

export const skills = [
  { area: 'Languages', items: 'Python, Java, JavaScript, TypeScript, SQL' },
  { area: 'Web', items: 'React, Flask, REST APIs, HTML, CSS, Bootstrap' },
  { area: 'Data', items: 'PostgreSQL, SQLite' },
  { area: 'Security', items: 'JWT authentication, role-based access control, encryption, Wireshark' },
  { area: 'Tools', items: 'Git, GitHub Actions, Docker, Linux, Postman' },
];

export const background = [
  {
    title: 'BSc Computer Science',
    place: 'Brunel University London',
    dates: 'Graduating 2027',
    detail: 'Software development, usability engineering, algorithms, networks and operating systems.',
  },
  {
    title: 'Freelance web developer',
    place: 'Self-employed',
    dates: 'Mar 2025 to present',
    detail: 'Responsive web applications built with React and Python, from design through to deployment.',
  },
];
