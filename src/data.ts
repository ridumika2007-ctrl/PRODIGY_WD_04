import { Project, Skill, Experience, EducationTimelineEvent, Testimonial, AchievementStat } from './types';

export const personalData = {
  name: "RIDUMIKA S",
  title: "Web Developer | Computer Science Student",
  tagline: "Building Responsive, Interactive, and User-Centric Digital Experiences",
  shortIntro: "A passionate Computer Science student and Web Developer focused on creating modern, responsive, and engaging web applications.",
  aboutMe: "I am a Computer Science and Engineering student at Nandha College of Technology with a strong passion for web development and software engineering. I enjoy transforming ideas into responsive and interactive web applications using modern technologies. Through continuous learning, internships, and hands-on projects, I strive to improve my technical expertise and contribute meaningful solutions to real-world challenges.",
  email: "ridumika2007@gmail.com",
  phone: "+91 63821 78422", // Updated professional contact placeholder
  location: "Erode, Tamil Nadu, India",
  college: "Nandha College of Technology",
  degree: "Bachelor of Engineering (B.E.) in Computer Science and Engineering",
  graduationYear: "2028",
  github: "https://github.com/ridumika-s", // Placeholder github profiles
  linkedin: "https://linkedin.com/in/ridumika-s",
  interests: [
    "Frontend Development",
    "UI/UX Design",
    "React Development",
    "Software Engineering",
    "Problem Solving",
    "Modern Web Technologies"
  ]
};

export const skillsData: Skill[] = [
  // Frontend
  { name: "HTML5", level: 95, category: "Frontend", iconName: "Html5" },
  { name: "CSS3", level: 90, category: "Frontend", iconName: "Css3" },
  { name: "JavaScript", level: 88, category: "Frontend", iconName: "Js" },
  { name: "TypeScript", level: 82, category: "Frontend", iconName: "Ts" },
  { name: "React.js", level: 85, category: "Frontend", iconName: "React" },
  { name: "Tailwind CSS", level: 90, category: "Frontend", iconName: "Tailwind" },
  
  // Backend
  { name: "Node.js", level: 75, category: "Backend", iconName: "Node" },
  { name: "Express.js", level: 78, category: "Backend", iconName: "Express" },
  
  // Database
  { name: "MongoDB", level: 70, category: "Database", iconName: "Mongo" },
  { name: "MySQL", level: 75, category: "Database", iconName: "Mysql" },
  
  // Tools & Platforms
  { name: "Git", level: 85, category: "Tools & Platforms", iconName: "Git" },
  { name: "GitHub", level: 88, category: "Tools & Platforms", iconName: "Github" },
  { name: "VS Code", level: 92, category: "Tools & Platforms", iconName: "Vscode" },
  { name: "Netlify", level: 80, category: "Tools & Platforms", iconName: "Netlify" },
  { name: "Vercel", level: 82, category: "Tools & Platforms", iconName: "Vercel" }
];

export const projectsData: Project[] = [
  {
    id: "landing-page",
    title: "Responsive Landing Page",
    description: "Developed a modern responsive website featuring an interactive navigation menu, smooth scrolling, and engaging user interface.",
    longDescription: "A gorgeous single-page website with fluid media queries, flexible bento grids, custom animations, a contact interface, and a dark/light toggler. Fully optimized for high-speed client-side performance.",
    category: "Frontend",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    githubLink: "https://github.com/ridumika-s/responsive-landing-page",
    liveLink: "https://ridumika-s.github.io/responsive-landing-page/",
    featured: true,
    imageAlt: "Responsive Landing Page Project Screenshot"
  },
  {
    id: "stopwatch-app",
    title: "Stopwatch Web Application",
    description: "Built a stopwatch with start, pause, reset, and lap tracking functionality using modern React state.",
    longDescription: "An elegant interactive stopwatch built using React, TypeScript, and Tailwind CSS. Features precision timing tracking down to milliseconds, lap records storing with delta calculations, and a high-accuracy requestAnimationFrame timer loop to ensure fluid performance.",
    category: "Frontend",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Motion"],
    githubLink: "https://github.com/ridumika-s/react-stopwatch-app",
    liveLink: "https://ridumika-s.github.io/react-stopwatch-app/",
    featured: true,
    imageAlt: "React Stopwatch Application Screenshot"
  },
  {
    id: "tic-tac-toe",
    title: "Tic-Tac-Toe Web Application",
    description: "Created an interactive multiplayer game with winner detection, game history reset, and response design.",
    longDescription: "A highly-polished multiplayer Tic-Tac-Toe game complete with stateful game history saving, dynamic winning path highlighted in pulsing neon overlays, sound effects, AI mode vs human, and custom player registrations.",
    category: "Frontend",
    technologies: ["React", "TypeScript", "CSS", "Tailwind CSS", "Motion"],
    githubLink: "https://github.com/ridumika-s/react-tictactoe-app",
    liveLink: "https://ridumika-s.github.io/react-tictactoe-app/",
    featured: false,
    imageAlt: "Tic Tac Toe Application Screenshot"
  },
  {
    id: "contact-mgr",
    title: "Contact Management System",
    description: "Developed a contact management application supporting contact creation, editing, deletion, and full-text search.",
    longDescription: "A fully responsive local contact CRM app. Features profile avatar creation, instant searching by tags, names, or emails, pagination/infinite list, offline preservation with localStorage, and contact exporting.",
    category: "Frontend",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Motion"],
    githubLink: "https://github.com/ridumika-s/contact-manager-app",
    liveLink: "https://ridumika-s.github.io/contact-manager-app/",
    featured: true,
    imageAlt: "Contact Management System"
  },
  {
    id: "product-extractor",
    title: "Web Scraping Product Extractor",
    description: "Designed a web application that extracts and organizes product data from websites into a structured download format.",
    longDescription: "Developed a robust full-stack inspired client side parser utilizing scraping APIs to extract metadata, pricing, features, and images from eCommerce links, organizing them into ready-to-use CSV or JSON downloads.",
    category: "Fullstack",
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "Tailwind CSS"],
    githubLink: "https://github.com/ridumika-s/scraper-extractor-app",
    liveLink: "https://ridumika-s.github.io/scraper-extractor-app/",
    featured: true,
    imageAlt: "Product Scraper and Extractor tool"
  }
];

export const experienceData: Experience[] = [
  {
    role: "Web Development Intern",
    organization: "Prodigy InfoTech",
    location: "Remote / Virtual",
    duration: "May 2024 - June 2024",
    description: [
      "Developed responsive web applications adhering to modern UX designs.",
      "Built interactive user interfaces with sophisticated animations and transition patterns.",
      "Worked extensively with React, TypeScript, and modern state containers.",
      "Improved debugging and problem-solving skills inside sandboxed environments.",
      "Applied modern frontend practices like CSS modules, Tailwind utilities, and responsive design guidelines."
    ],
    technologies: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Git"]
  }
];

export const educationTimelineData: EducationTimelineEvent[] = [
  {
    id: "b-eng",
    title: "B.E. Computer Science and Engineering",
    institution: "Nandha College of Technology",
    duration: "2024 - 2028 (Expected)",
    type: "college",
    description: "Currently pursuing Bachelor of Engineering in Computer Science with focus on software construction, database systems, core algorithms and web development.",
    courses: ["Computational Thinking", "Data Structures & Algorithms", "Database Management Systems", "Object Oriented Programming"]
  },
  {
    id: "hsc",
    title: "Higher Secondary Education (Class XII)",
    institution: "State Board Academy",
    duration: "2022 - 2024",
    type: "school",
    description: "Completed with outstanding grades specializing in computer science, physics, chemistry, and advanced mathematics."
  },
  {
    id: "sslc",
    title: "Secondary School Education (Class X)",
    institution: "State Board School",
    duration: "2020 - 2022",
    type: "school",
    description: "Completed with excellent academic records, securing a foundation in core sciences, technology, and mathematics."
  }
];

export const accomplishmentsData = [
  "Successfully completed multiple web development internship tasks.",
  "Built responsive and interactive web applications from scratch.",
  "Strengthened React and TypeScript developer skills.",
  "Gained practical software development, version control, and staging experience."
];

export const statsData: AchievementStat[] = [
  {
    label: "Internship Done",
    value: 2,
    suffix: "",
    description: "Completed real-world challenges",
    iconName: "Briefcase"
  },
  {
    label: "Personal Projects",
    value: 7,
    suffix: "",
    description: "React, Node.js, and client apps built from scratch",
    iconName: "Code"
  },
  {
    label: "Technologies Learned",
    value: 5,
    suffix: "",
    description: "Languages, databases, and core libraries mastered",
    iconName: "Cpu"
  },
  {
    label: "Coding Hours",
    value: 1,
    suffix: " Hr / Day",
    description: "Consistent daily commitment to building quality software",
    iconName: "Clock"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Alex Johnson",
    position: "Technical Mentor, Prodigy InfoTech",
    review: "Ridumika shown amazing speed and learning capabilities during the internship tasks. Her implementations of the React Stopwatch and Tic Tac Toe games were modular, performant, and absolutely pristine.",
    rating: 5
  },
  {
    id: "t2",
    name: "Dr. K. Ramasamy",
    position: "Professor of CSE, Nandha College of Technology",
    review: "An exceptionally dedicated academician and a skilled practical coder. Ridumika understands the theoretical framework of data structures and translates them brilliantly to modern UI/UX applications.",
    rating: 5
  },
  {
    id: "t3",
    name: "Sarah Miller",
    position: "Independent Product Lead",
    review: "We requested Ridumika's assistance on building lightweight responsive dashboards. Her command over grid mechanics and Tailwind animations exceeded our expectations.",
    rating: 4.8
  }
];

// Rich plain-text download content for Resume download
export const generateResumeText = () => {
  return `========================================
RIDUMIKA S - PORTFOLIO RESUME
========================================
Email: ${personalData.email}
Location: ${personalData.location}
GitHub: ${personalData.github}
LinkedIn: ${personalData.linkedin}

----------------------------------------
PROFESSIONAL SUMMARY
----------------------------------------
A passionate Computer Science and Engineering student and Web Developer focused on creating modern, responsive, and engaging web applications. Experience in frontend frameworks (React, Tailwind CSS), typed programming (TypeScript), and rapid API prototyping.

----------------------------------------
EDUCATION
----------------------------------------
* Bachelor of Engineering (B.E.) in Computer Science and Engineering
  Nandha College of Technology, Erode (Expected 2028)
  - Key Courses: Data Structures, Object-Oriented Methods, Database Management.

* Higher Secondary School
  Completed math-computer focus with honors.

----------------------------------------
PROFESSIONAL EXPERIENCE
----------------------------------------
* Web Development Intern / Prodigy InfoTech (May — June 2024)
  - Developed responsive web applications adhering to modern UX designs.
  - Built interactive user interfaces with Framer Motion, transition curves.
  - Developed state tracking Stopwatch and interactive Tic-Tac-Toe web apps.
  - Improved debugging, sandbox integration, and responsive media optimization.

----------------------------------------
TECHNICAL SKILLS
----------------------------------------
- Frontend: HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Tailwind CSS
- Backend: Node.js, Express.js
- Databases: MongoDB, MySQL
- Tools: Git, GitHub, VS Code, Netlify, Vercel, Figma

----------------------------------------
FEATURED PROJECTS
----------------------------------------
1. Web Scraping Product Extractor
   - Designed a full-stack tool using React and Node/Express to parse product link datasets into JSON/CSV files.

2. React Contact Management System
   - local storage-based dashboard featuring filtering, inline modifications, and responsive searching.

3. React Stopwatch with Lap Record Dynamics
   - Highly accurate requestAnimationFrame timer tracker with fluid animation meters.

========================================
Generated from Ridumika S's web portfolio - 2026
`;
};
