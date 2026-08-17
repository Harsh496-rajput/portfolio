import { ProfileData, Project, Skill, ExperienceItem, Certification, EducationItem } from '../types';

export const defaultProfile: ProfileData = {
  name: 'Harsh Raj',
  title: 'BTech CSE Student | Software Developer | Cloud & AI Enthusiast',
  subtitle: 'Aspiring Software Engineer passionate about building scalable full-stack applications, intelligent developer tooling, and modern distributed systems.',
  bio: 'I am a Computer Science & Engineering undergraduate with a strong foundation in data structures, algorithms, and full-stack web engineering. I enjoy architecting intuitive user experiences, solving algorithmic challenges, and shipping robust, production-ready applications.',
  careerObjective: 'Seeking software engineering internship and full-time opportunities where I can contribute to impactful web applications, cloud infrastructure, and innovative software solutions.',
  philosophy: 'Clean architecture, maintainable TypeScript code, and user-centric design make software reliable and delightful to use.',
  enjoyBuilding: 'Modern web applications, real-time notification systems, developer productivity platforms, and cloud-backed microservices.',
  email: 'mr.rajput5957@gmail.com',
  phone: '+91 XXXXX XXXXX',
  location: 'Greater Noida',
  university: 'ITS Engineering College',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  avatarUrl: 'https://i.postimg.cc/4xRT7c5Z/Whats-App-Image-2026-08-17-at-9-20-12-AM.jpg',
  availableForWork: true,
  statusBadge: 'Open to SDE Internships & Full-Time Opportunities',
};

export const defaultSkills: Skill[] = [
  // Programming
  { name: 'Java', category: 'Programming', level: 'Proficient', iconName: 'Coffee', color: '#f89820', description: 'OOP, Collections, Multithreading, DSA & Spring Boot Basics' },
  { name: 'Python', category: 'Programming', level: 'Proficient', iconName: 'FileCode2', color: '#3776ab', description: 'Scripting, Automation, Data Processing & FastAPI' },
  { name: 'JavaScript', category: 'Programming', level: 'Advanced', iconName: 'Code', color: '#f7df1e', description: 'ES6+, Asynchronous Programming, Closures & DOM APIs' },
  { name: 'TypeScript', category: 'Programming', level: 'Proficient', iconName: 'Binary', color: '#3178c6', description: 'Strict Type Safety, Generics & Interface Definitions' },
  { name: 'C / C++', category: 'Programming', level: 'Proficient', iconName: 'Cpu', color: '#00599c', description: 'System Programming, Memory Management & Core DSA' },

  // Web Development
  { name: 'React', category: 'Web Development', level: 'Advanced', iconName: 'Atom', color: '#61dafb', description: 'Hooks, Custom Context, Performance Optimization & SPA' },
  { name: 'HTML5 & CSS3', category: 'Web Development', level: 'Advanced', iconName: 'Layout', color: '#e34f26', description: 'Semantic Markup, Responsive Layouts, Flexbox & CSS Grid' },
  { name: 'Tailwind CSS', category: 'Web Development', level: 'Advanced', iconName: 'Palette', color: '#38bdf8', description: 'Utility-first Styling, Responsive Design & Theming' },
  { name: 'Node.js & Express', category: 'Web Development', level: 'Proficient', iconName: 'Server', color: '#68a063', description: 'RESTful APIs, Middleware, JWT Authentication & CRUD' },
  { name: 'Next.js', category: 'Web Development', level: 'Intermediate', iconName: 'Layers', color: '#ffffff', description: 'Server Components, SSR, Dynamic Routing & API Routes' },
  { name: 'PostgreSQL / SQL', category: 'Web Development', level: 'Proficient', iconName: 'Database', color: '#336791', description: 'Relational Schema Design, Indexing, Queries & ACID' },

  // Cloud & Tools
  { name: 'AWS', category: 'Cloud & Tools', level: 'Intermediate', iconName: 'Cloud', color: '#ff9900', description: 'EC2, S3, Lambda, CloudFront, IAM & RDS' },
  { name: 'Git', category: 'Cloud & Tools', level: 'Advanced', iconName: 'GitBranch', color: '#f05032', description: 'Branching Strategies, Merge Rebase, PR Workflows' },
  { name: 'GitHub', category: 'Cloud & Tools', level: 'Advanced', iconName: 'Github', color: '#e6edf3', description: 'GitHub Actions CI/CD, Issue Tracking, Projects' },
  { name: 'VS Code', category: 'Cloud & Tools', level: 'Advanced', iconName: 'Terminal', color: '#007acc', description: 'Extensions, Debugging, Snippets & Workspace Config' },
  { name: 'Linux / Bash', category: 'Cloud & Tools', level: 'Proficient', iconName: 'TerminalSquare', color: '#fcc624', description: 'Shell Scripting, Process Management, SSH & Permissions' },
  { name: 'Docker', category: 'Cloud & Tools', level: 'Intermediate', iconName: 'Box', color: '#2496ed', description: 'Containerization, Dockerfile, Multi-stage Builds' },
  { name: 'Postman', category: 'Cloud & Tools', level: 'Proficient', iconName: 'Send', color: '#ff6c37', description: 'API Testing, Environment Collections & Mock Servers' },
];

export const defaultProjects: Project[] = [
  {
    id: 'student-timetable',
    title: 'Student Timetable & Class Notification',
    tagline: 'Automated campus scheduling with real-time class alerts and teacher announcement portal.',
    description: 'A web application that allows students to view timetables and receive class notifications while teachers can manage schedules and announcements.',
    longDescription: 'Engineered a full-stack timetable orchestrator tailored for college departments. Features dynamic conflict resolution for lecture halls, automated broadcast notifications for class changes or cancellations, and role-based access for students, faculty, and administrators.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    category: 'Full Stack',
    featured: true,
    tags: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'PostgreSQL', 'WebSockets'],
    githubUrl: 'https://github.com',
    demoUrl: '#',
    features: [
      'Role-based dashboards for Students, Faculty, and Department Administrators',
      'Real-time lecture conflict detector preventing classroom overlap',
      'Automated WhatsApp/Email & In-App broadcast notifications for room shifts',
      'Exportable weekly schedule in PDF, iCal, and Google Calendar sync formats',
      'Offline caching support with progressive web app capabilities'
    ],
    architecture: [
      'React frontend with custom responsive schedule grid',
      'Node.js REST API with WebSocket event gateway for instant alerts',
      'Relational PostgreSQL schema with normalized constraints for time slots',
      'Redis cache for quick lecture queries during peak morning lookups'
    ],
    metrics: [
      { label: 'Active Test Users', value: '450+' },
      { label: 'Notification Latency', value: '< 250ms' },
      { label: 'Schedule Conflicts', value: '0%' }
    ]
  },
  {
    id: 'ai-website-builder',
    title: 'AI Website Builder',
    tagline: 'Generates responsive, production-ready web interfaces from natural language prompts.',
    description: 'An AI-powered project that generates modern websites using natural-language instructions.',
    longDescription: 'Developed an intelligent web creation suite that parses natural language product prompts, decomposes them into modular UI blocks, and synthesizes clean Tailwind CSS and HTML/React layouts with interactive live previewing and one-click code exporting.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    category: 'AI & Web',
    featured: true,
    tags: ['TypeScript', 'React', 'Gemini AI', 'Tailwind CSS', 'Monaco Editor'],
    githubUrl: 'https://github.com',
    demoUrl: '#',
    features: [
      'Prompt-to-Component synthesis utilizing state-of-the-art LLM streaming',
      'Integrated live iframe sandbox with responsive viewport toggles (Mobile/Tablet/Desktop)',
      'Built-in code inspector with syntax highlighting and instant ZIP download',
      'Style theme switchers (Dark Charcoal, Minimalist Clean, Cyber Gradient)',
      'History revision tracker for prompt iteration and rollbacks'
    ],
    architecture: [
      'Client-side state manager with debounced prompt execution',
      'Secure proxy endpoints ensuring zero token leakage in client code',
      'Virtual iframe sandboxing with postMessage communication for secure rendering',
      'Dynamic CSS tokenizer extracting custom utility classes on demand'
    ],
    metrics: [
      { label: 'Avg Gen Time', value: '3.2s' },
      { label: 'Component Accuracy', value: '98%' },
      { label: 'Export Formats', value: 'React / HTML' }
    ]
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    tagline: 'High-performance, accessible developer portfolio featuring fluid physics and dark aesthetics.',
    description: 'A responsive developer portfolio showcasing skills, projects and achievements with modern animations.',
    longDescription: 'Crafted a bespoke personal portfolio website engineered with React, Framer Motion, and Tailwind CSS. Built with a focus on web vitals, zero layout shift, smooth scroll reveals, customizable theme settings, and seamless recruiter usability.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    category: 'Frontend',
    featured: false,
    tags: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com',
    demoUrl: '#',
    features: [
      'Dark-first visual hierarchy with high-contrast typography and subtle glowing gradients',
      'Interactive 3D card tilt physics and GPU-accelerated scroll animations',
      'Simulated GitHub 52-week contribution chart with interactive tooltips',
      'Interactive Resume Viewer with printable format and one-click PDF trigger',
      'Real-time contact validation and accessible ARIA attributes'
    ],
    architecture: [
      'Modular TypeScript component architecture adhering to single-responsibility principles',
      'Context API for live parameter customization across all sections',
      'Optimized asset loading with IntersectionObserver trigger points'
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Accessibility', value: '100%' },
      { label: 'Bundle Size', value: '< 150kb' }
    ]
  },
  {
    id: 'cloud-microservice',
    title: 'Distributed File Processing Pipeline',
    tagline: 'Asynchronous cloud-native file converter and thumbnail generator using AWS S3 & Lambda.',
    description: 'Event-driven serverless system for batch image and PDF processing with secure signed URL access.',
    longDescription: 'Architected an asynchronous worker queue that listens to S3 bucket upload events, initiates serverless Lambda microservices for image compression, watermarking, and metadata extraction, and persists records in DynamoDB.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    category: 'Cloud & Systems',
    featured: false,
    tags: ['AWS Lambda', 'S3', 'Python', 'Node.js', 'DynamoDB', 'Docker'],
    githubUrl: 'https://github.com',
    demoUrl: '#',
    features: [
      'Zero-idle serverless execution with automated auto-scaling up to 1,000 concurrent jobs',
      'Secure pre-signed URL generation for direct client uploads with strict TTL',
      'Lossless WebP compression yielding 60% bandwidth reduction',
      'Dead-letter queue (DLQ) alerts for automated failure recovery'
    ],
    architecture: [
      'Event-driven Amazon S3 bucket notification trigger',
      'AWS Lambda compute workers bundled via Docker container images',
      'CloudWatch monitoring dashboards with latency alarms'
    ],
    metrics: [
      { label: 'Throughput', value: '500+ files/min' },
      { label: 'Cost Reduction', value: '75%' },
      { label: 'Uptime', value: '99.9%' }
    ]
  }
];

export const defaultExperiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Software Developer Intern',
    organization: '[INTERNSHIP / COMPANY NAME]',
    location: '[LOCATION / REMOTE]',
    duration: 'Jun 2025 – Aug 2025',
    type: 'Internship',
    description: 'Contributed to front-end and back-end modules of core web applications, improving API performance and user workflows.',
    bullets: [
      'Developed reusable React and TypeScript components, cutting UI development turnaround by 25%.',
      'Refactored legacy REST endpoints in Node.js/Express, optimizing database query response times by 30%.',
      'Collaborated with senior engineers in Agile sprints, code reviews, and automated CI/CD unit testing.'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Git', 'Docker']
  },
  {
    id: 'exp-2',
    role: 'Open Source Contributor & Campus Tech Lead',
    organization: '[STUDENT DEVELOPER CLUB / OPEN SOURCE]',
    location: '[YOUR UNIVERSITY]',
    duration: 'Aug 2024 – Present',
    type: 'Leadership & Community',
    description: 'Led technical workshops on modern web technologies and maintained open-source developer tooling for the student community.',
    bullets: [
      'Mentored 100+ junior students in foundational programming, Git version control, and full-stack development.',
      'Organized 2 campus hackathons and delivered hands-on workshops on Cloud Computing & React fundamentals.',
      'Contributed bug fixes and documentation enhancements to popular open-source JavaScript repositories.'
    ],
    technologies: ['JavaScript', 'Python', 'AWS', 'Git', 'Community Mentorship']
  }
];

export const defaultCertifications: Certification[] = [
  {
    id: 'cert-aws',
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services (AWS)',
    date: '2025',
    credentialId: 'AWS-CCP-XXXXXX',
    credentialUrl: 'https://aws.amazon.com/verification',
    badgeColor: '#ff9900',
    skills: ['AWS Cloud Architecture', 'Security & IAM', 'Compute (EC2/Lambda)', 'Cloud Storage (S3)'],
    icon: 'Cloud'
  },
  {
    id: 'cert-meta',
    title: 'Meta Front-End Developer Specialization',
    organization: 'Meta / Coursera',
    date: '2024',
    credentialId: 'META-FE-XXXXXX',
    credentialUrl: 'https://coursera.org/verify',
    badgeColor: '#0081fb',
    skills: ['React', 'JavaScript (ES6)', 'UI/UX Design', 'Version Control (Git)'],
    icon: 'Code'
  },
  {
    id: 'cert-dsa',
    title: 'Data Structures & Algorithms in Java',
    organization: 'GeeksforGeeks / Coding Ninjas',
    date: '2024',
    credentialId: 'DSA-JAVA-XXXXXX',
    credentialUrl: '#',
    badgeColor: '#00c49f',
    skills: ['Recursion & Backtracking', 'Trees & Graphs', 'Dynamic Programming', 'Complexity Analysis'],
    icon: 'Cpu'
  }
];

export const defaultEducation: EducationItem = {
  degree: 'Bachelor of Technology (BTech)',
  field: 'Computer Science & Engineering',
  institution: '[YOUR UNIVERSITY]',
  duration: '2024 – 2028 (Expected)',
  score: '8.8 / 10.0 CGPA',
  location: '[YOUR LOCATION]',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (Java/C++)',
    'Database Management Systems (DBMS)',
    'Operating Systems',
    'Computer Networks',
    'Cloud Computing & Distributed Systems',
    'Software Engineering & System Design',
    'Theory of Computation'
  ],
  highlights: [
    'Ranked in top 5% of department cohort with consistent academic excellence',
    'Active member of the University Competitive Coding & Innovation Cell',
    'Dean\'s Honor List recipient for consecutive semesters'
  ]
};

export const sampleGithubActivity = {
  totalContributionsThisYear: 842,
  longestStreak: '48 Days',
  currentStreak: '14 Days',
  topLanguages: [
    { name: 'TypeScript', percentage: 48, color: '#3178c6' },
    { name: 'Java', percentage: 26, color: '#f89820' },
    { name: 'Python', percentage: 16, color: '#3776ab' },
    { name: 'HTML/CSS', percentage: 10, color: '#e34f26' }
  ],
  recentCommits: [
    { repo: 'student-timetable-app', message: 'feat: add real-time websocket broadcast for class cancellation', date: '2 hours ago' },
    { repo: 'ai-website-builder', message: 'perf: optimize tokenizer and streaming AST node parsing', date: 'Yesterday' },
    { repo: 'distributed-file-pipeline', message: 'refactor: decouple S3 event queue and handle backoff retry', date: '3 days ago' },
    { repo: 'dsa-practice-vault', message: 'solve: LeetCode #207 Course Schedule using topological sort', date: '5 days ago' }
  ]
};
