export const profile = {
  name: 'Sreenivasulu Dasari',
  email: 'sreenivasulu.dasari.911@gmail.com',
  phone: '+91 9110772460',
  github: 'https://github.com/dasarisreenivas',
  linkedin: 'https://www.linkedin.com/in/dasari-sreenivasulu-804848253/',
  resume: '/Sreenivasulu-Dasari-Resume.pdf',
};

export const projects = [
  {
    id: 'zingbite',
    name: 'ZingBite',
    category: 'Full stack',
    date: 'September 2025',
    kicker: 'A better way to order together',
    description: 'A food delivery experience built for real life. Live rider tracking, collaborative group orders, and a Java-powered foundation.',
    tags: ['React 19', 'Spring Boot', 'MySQL', 'WebSockets'],
    github: 'https://github.com/dasarisreenivas/ZingBite',
    overview: 'A full-stack online food delivery application connecting a responsive single-page experience with backend services and real-time delivery updates.',
    details: [
      ['A connected experience', 'React 19, React Router v7, and Tailwind CSS v4 power the interface. WebSockets and Server-Sent Events support live rider GPS tracking and collaborative group ordering.'],
      ['Backend engineering', 'Java 17 / Spring Boot microservices and Tomcat 10 / Jakarta Servlets, with Hibernate ORM and HikariCP connection pooling. Custom CSRF validation and Argon2id hashing support application security.'],
      ['Testing and delivery', 'Python / pytest and Vitest cover integration and unit testing. Custom PowerShell scripts automate database migrations, schema seeding, and service orchestration.'],
    ],
    stack: ['React 19', 'React Router v7', 'Tailwind CSS v4', 'Java 17', 'Spring Boot', 'Jakarta Servlets', 'Hibernate', 'HikariCP', 'MySQL', 'WebSockets', 'SSE', 'pytest', 'Vitest', 'PowerShell'],
  },
  {
    id: 'campus',
    name: 'Campus Bridge',
    category: 'Full stack',
    date: 'January 2025',
    kicker: 'Learning, with fewer boundaries',
    description: 'Academic learning and coding practice in one place, with AI-assisted tools and live spaces to build together.',
    tags: ['LMS', 'GPT / Gemini APIs', 'Live code rooms'],
    github: 'https://github.com/dasarisreenivas/Campus-Bridge-Integrated-Academic-LMS-Coding-Skill-Development-Platform',
    overview: 'An integrated academic learning management and coding skill development platform, designed to connect university coursework with technical practice and placement preparation.',
    details: [
      ['Academic essentials', 'Lecture access, attendance tracking, assignment submissions, and faculty interaction come together in one learning environment.'],
      ['AI-assisted practice', 'GPT and Gemini APIs enable smart code hints, a debugging assistant, a job match recommender, and a code review bot.'],
      ['Built for collaboration', 'Live Group Code Rooms support real-time peer coding. Role-based dashboards give students, faculty, and placement officers tools for their academic and coding workflows.'],
    ],
    stack: ['Full-stack development', 'Learning management', 'GPT API', 'Gemini API', 'Real-time collaboration', 'Role-based dashboards'],
  },
  {
    id: 'research',
    name: 'Reading between the signals',
    fullName: 'Multimodal Depression Detection using Transformers',
    category: 'AI & research',
    date: 'April 2026',
    kicker: 'Multimodal AI research',
    description: 'Exploring how text, images, and video can work together to identify depressive patterns through machine learning.',
    tags: ['DeBERTa', 'VGG16', 'SVM fusion'],
    github: 'https://github.com/dasarisreenivas/Depression-Detection-From-Facebook-Posts-Using-Emotions-and-Psychological-Cues',
    overview: 'A research project combining linguistic, visual, and behavioral features to study depressive patterns across multiple data modalities.',
    details: [
      ['Multiple signals, one model', 'DeBERTa and VGG16 analyze text, images, and video. SVM-based late fusion combines the multimodal predictions for classification.'],
      ['Working with real-world data', 'Reddit, FER-2013, and RAVDESS datasets support processing and training across linguistic, visual, and behavioral features.'],
      ['Research recognition', 'The research paper was accepted for publication in Springer conference proceedings at PCCDA, hosted virtually by Sejong University, South Korea.'],
    ],
    stack: ['DeBERTa', 'VGG16', 'SVM', 'Reddit', 'FER-2013', 'RAVDESS'],
    note: 'An academic research project, not a clinical diagnostic tool.',
  },
];

export const skillGroups = [
  { title: 'Languages & foundations', icon: 'code', description: 'The building blocks behind the work.', skills: ['Java', 'J2EE', 'Python', 'SQL', 'HTML', 'CSS', 'OOP'] },
  { title: 'Web & backend', icon: 'layers', description: 'From the first click to the database.', skills: ['React', 'Spring Boot', 'Hibernate', 'REST APIs', 'Microservices', 'MySQL'] },
  { title: 'AI & developer tools', icon: 'sparkles', description: 'A curious mind. A practical toolkit.', skills: ['ChatGPT', 'Codex', 'OpenCode', 'Ollama (Nemotron 3 Ultra)', 'VS Code', 'Eclipse', 'Google Colab', 'Git', 'GitHub'] },
];

export const education = [
  { school: 'Mohan Babu University', qualification: 'B.Tech · Artificial Intelligence & Machine Learning', date: 'Aug 2022 — Apr 2026', location: 'Tirupati, Andhra Pradesh', grade: '9.35', gradeLabel: 'CGPA' },
  { school: 'Narayana Junior College', qualification: 'Board of Intermediate Education, AP', date: 'Jun 2020 — May 2022', location: 'Anantapur, Andhra Pradesh', grade: '7.02', gradeLabel: 'CGPA' },
  { school: 'Sri Chaitanya School', qualification: 'Secondary School of Education, AP', date: 'Jun 2019 — May 2020', location: 'Anantapur, Andhra Pradesh', grade: '10.00', gradeLabel: 'CGPA' },
];

export const coursework = ['Data Structures', 'Algorithm Analysis', 'DBMS', 'Artificial Intelligence', 'Deep Learning', 'OOP through Java'];

export function filterProjects(category) {
  return category === 'All work' ? projects : projects.filter(project => project.category === category);
}
