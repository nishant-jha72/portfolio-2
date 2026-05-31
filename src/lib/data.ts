import type {
  Achievement,
  Education,
  Experience,
  PersonalInfo,
  Project,
  Skill,
} from "@/types";

export const personal: PersonalInfo = {
  name: "Nishant Jha",
  title: [
    "Full-Stack Developer",
    "MERN Stack Engineer",
    "AI/ML Enthusiast",
    "Problem Solver",
  ],
  email: "jhanishant985@gmail.com",
  phone: "9142198460",
  phoneDisplay: "+91 XXXXXXXX",
  github: "https://github.com/Nishant-jha72",
  leetcode: "https://leetcode.com/Nishant-jha72",
  linkedin: "https://linkedin.com/in/Nishant-jha72",
  location: "Meerut, Uttar Pradesh, India",
  summary:
    "Full-Stack Developer with hands-on experience in the MERN stack, microservices architecture, and AI/ML integration. Skilled in building scalable web applications and REST APIs, with 800+ DSA problems solved on LeetCode (1600+ rating).",
};

export const experience: Experience[] = [
  {
    company: "TGH Software Solutions",
    role: "Software Developer Intern",
    duration: "May 2026 – Present",
    location: "Remote",
    type: "current",
    color: "--purple",
    skills: [
      "BOOMI",
      "MuleSoft",
      "API Integration",
      "XML",
      "JSON",
      "SOAP",
      "REST",
      "iPaaS",
    ],
    points: [
      "Working with Dell Boomi integration platform for enterprise-level API orchestration and data transformation workflows.",
      "Implementing MuleSoft Anypoint Platform for designing and deploying scalable integration solutions between enterprise systems.",
      "Building and consuming REST and SOAP APIs with XML/JSON data formats for seamless system-to-system communication.",
      "Developing ETL pipelines and middleware integrations connecting cloud and on-premise enterprise applications.",
      "Learning enterprise integration patterns (EIP) and applying them in real-world B2B/B2C integration scenarios.",
    ],
  },
  {
    company: "Hack 2 Skill",
    role: "Gen AI / Prompt Engineering Intern",
    duration: "Jun 2025 – Jul 2025",
    location: "Remote",
    type: "past",
    color: "--cyan",
    skills: [
      "Gemini Flash 2.5 API",
      "RAG",
      "Prompt Engineering",
      "Imagen",
      "JupyterLab",
      "Python",
    ],
    points: [
      "Developed an AI-powered Image Generation system using the Gemini Flash 2.5 API in JupyterLab, integrating prompt-based image synthesis and real-time inference workflows.",
      "Explored and implemented Retrieval-Augmented Generation (RAG), Imagen models, and advanced Prompt Engineering techniques in real-world projects.",
      "Utilized Generative AI APIs to design and deploy multiple ML-driven web applications with scalable AI inference pipelines.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Attendo",
    subtitle: "Employee Management System",
    stack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenCV.js",
    ],
    status: "live",
    liveUrl: "https://attendo-beta-two.vercel.app/",
    githubUrl: "https://github.com/nishant-jha72/attendo",
    color: "--cyan",
    description:
      "Face-recognition-based attendance system using MERN stack for secure employee authentication.",
    highlights: [
      "Integrated OpenCV.js for facial detection achieving 90%+ real-time authentication accuracy",
      "Designed REST APIs with CRUD operations and optimized database schemas",
      "Built secure employee authentication flow with role-based access",
    ],
  },
  {
    name: "Promos",
    subtitle: "Social Media Platform",
    stack: ["React.js", "Node.js", "Vite", "Express", "MongoDB", "JWT"],
    status: "live",
    liveUrl: "https://promos-web.netlify.app/",
    githubUrl: "https://github.com/nishant-jha72/promos-web-app",
    color: "--purple",
    description:
      "Platform connecting promoters and clients with role-based access control.",
    highlights: [
      "Built secure RESTful APIs with JWT authentication and bcrypt encryption",
      "Implemented NodeMailer-based email services for notifications",
      "Designed role-based access control for promoters and clients",
    ],
  },
  {
    name: "ArenaForage",
    subtitle: "Dual Microservice Platform",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "MySQL"],
    status: "in-progress",
    liveUrl: "https://arenaforage.vercel.app/",
    githubUrl: "https://github.com/nishant-jha72/arenaForage",
    color: "--orange",
    description:
      "Dual-microservice architecture platform supporting 100+ concurrent users.",
    highlights: [
      "Designing dual-microservice architecture with MongoDB and MySQL data layers",
      "Implemented API gateway, JWT authentication and role-based access control",
      "Optimized system performance supporting 100+ concurrent users",
    ],
  },
];

export const skills: Record<string, Skill[]> = {
  Languages: [
    { name: "JavaScript", level: 90 },
    { name: "Java", level: 78 },
    { name: "C++", level: 85 },
    { name: "C#", level: 72 },
    { name: "Python", level: 75 },
    { name: "C", level: 80 },
  ],
  Frontend: [
    { name: "React.js", level: 90 },
    { name: "HTML5/CSS3", level: 92 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Bootstrap", level: 80 },
  ],
  "UI/UX": [
    { name: "UI Design", level: 82 },
    { name: "UX Research", level: 76 },
    { name: "Wireframing", level: 80 },
    { name: "Prototyping", level: 78 },
    { name: "Figma", level: 80 },
    { name: "Design Systems", level: 74 },
  ],
  Backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 85 },
    { name: "Spring Boot", level: 74 },
    { name: "REST API", level: 90 },
    { name: "MVC Pattern", level: 82 },
  ],
  Database: [
    { name: "MongoDB", level: 85 },
    { name: "PostgreSQL", level: 76 },
    { name: "MySQL", level: 78 },
    { name: "Database Design", level: 80 },
  ],
  "Integration & Cloud": [
    { name: "BOOMI", level: 65 },
    { name: "MuleSoft", level: 60 },
    { name: "AWS", level: 70 },
    { name: "SOAP/REST/XML/JSON", level: 85 },
  ],
  "AI/ML": [
    { name: "Prompt Engineering", level: 80 },
    { name: "Gemini API", level: 75 },
    { name: "RAG", level: 70 },
    { name: "OpenCV.js", level: 72 },
  ],
  Architecture: [
    { name: "Microservices", level: 78 },
    { name: "API Gateway", level: 75 },
    { name: "System Design", level: 72 },
  ],
  Tools: [
    { name: "Git/GitHub", level: 88 },
    { name: "Adobe XD", level: 70 },
    { name: "JupyterLab", level: 75 },
    { name: "Postman", level: 85 },
  ],
};

export const education: Education[] = [
  {
    degree: "B.Tech Computer Science",
    institution: "Meerut Institute Of Technology, AKTU",
    duration: "2022 – May 2026 (Expected)",
    location: "Meerut, Uttar Pradesh",
    score: "GPA: 7.50 / 10.00",
    courses: [
      "Data Structures & Algorithms (C++)",
      "OOP",
      "DBMS",
      "Design & Analysis of Algorithms",
    ],
  },
  {
    degree: "Class 12 (PCM)",
    institution: "Marwari College Bhagalpur",
    duration: "2022",
    location: "Bhagalpur, Bihar",
    score: "71.6%",
    courses: [],
  },
  {
    degree: "Class 10",
    institution: "MVHS Bharatsheela",
    duration: "2020",
    location: "Banka, Bihar",
    score: "78.6%",
    courses: [],
  },
];

export const achievements: Achievement[] = [
  {
    icon: "🏆",
    title: "LeetCode 800+ Problems",
    desc: "Solved 800+ DSA problems on LeetCode with 1600+ contest rating",
  },
  {
    icon: "🥇",
    title: "Top 3000 Globally",
    desc: "Ranked Top 3000 on LeetCode Biweekly Contest 178 globally",
  },
  {
    icon: "⚡",
    title: "Hackathon Participant",
    desc: "Regularly participates in hackathons and competitive coding contests",
  },
  {
    icon: "🤖",
    title: "AI/ML Builder",
    desc: "Built AI-powered applications using Gemini, RAG, and OpenCV at production scale",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "800+", label: "Problems" },
  { value: "1600+", label: "Rating" },
  { value: "2", label: "Internships" },
  { value: "3", label: "Projects" },
];

export const aboutStats = [
  { value: "800+", label: "Problems Solved" },
  { value: "1600+", label: "Contest Rating" },
  { value: "3", label: "Projects Built" },
  { value: "2", label: "Internships" },
];

export const terminalLines = [
  '$ whoami',
  'Nishant Jha - Full Stack Developer',
  '$ cat skills.txt',
  'JavaScript · React.js · UI/UX · Figma · Node.js · Spring Boot · PostgreSQL',
  '$ cat status.txt',
  'Available for opportunities 🟢',
  '$ echo $location',
  'Meerut, UP, India',
];

export const skillIcons: Record<string, string> = {
  Languages: "💻",
  Frontend: "🎨",
  "UI/UX": "✨",
  Backend: "⚙️",
  Database: "🗄️",
  "Integration & Cloud": "☁️",
  "AI/ML": "🤖",
  Architecture: "🏗️",
  Tools: "🛠️",
};

export const leetcodeStats = [
  { label: "Rating", value: "1600+" },
  { label: "Top 3000 Biweekly 178", value: "Global" },
  { label: "Problems", value: "800+" },
];
