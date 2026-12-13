export interface NavItem {
  id: string;
  label: string;
  shortcut: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  resumePath: string;
  avatarPath: string;
  availability: string;
  summary: string;
  metrics: { label: string; value: string; detail: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  type: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'enterprise' | 'fullstack' | 'mern';
  stackLabel: string;
  periodContext: string;
  summary: string;
  highlights: string[];
  tech: string[];
  architecture: {
    backend: string;
    frontend: string;
    database: string;
    integrations: string;
  };
  image?: string;
  previewType: 'qms' | 'homecare' | 'rms' | 'medinventory' | 'image';
  /** Add repository URL here in the future to automatically enable the "View Source" link */
  repoUrl?: string;
  /** Add live demo URL here in the future if hosted */
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  year: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Overview', shortcut: '01' },
  { id: 'experience', label: 'Experience', shortcut: '02' },
  { id: 'projects', label: 'Projects', shortcut: '03' },
  { id: 'skills', label: 'Stack', shortcut: '04' },
  { id: 'education', label: 'Education', shortcut: '05' },
  { id: 'contact', label: 'Contact', shortcut: '06' },
];

export const PROFILE: ProfileData = {
  name: 'Nishil Shah',
  handle: 'nishilshah1012',
  role: 'Software Engineer',
  tagline: 'Full-Stack Engineer crafting resilient ASP.NET Core APIs, Angular interfaces & SQL-backed enterprise systems.',
  location: 'Ahmedabad, Gujarat, India',
  phone: '+91 7048101635',
  email: 'shahnishil1012@gmail.com',
  github: 'https://github.com/NishilShah1012',
  linkedin: 'https://www.linkedin.com/in/nishil-shah-077560246',
  resumePath: '/assets/NishilShahResume.pdf',
  avatarPath: '/assets/profile-studio.jpg',
  availability: 'Software Engineer @ Adrta Technology',
  summary:
    'Full-Stack Software Engineer with approximately 1 year of professional experience building enterprise web applications using ASP.NET Core Web API, C#, Angular, and relational databases. Strong SQL foundation across stored procedures, complex queries, query optimization, and schema design, paired with RESTful APIs, Dapper, Entity Framework Core, JWT security, SignalR, and working knowledge of LLM APIs and Model Context Protocol (MCP).',
  metrics: [
    { label: 'Experience', value: '~1 Yr', detail: 'Enterprise & Agile Delivery' },
    { label: 'Core Stack', value: '.NET + Angular', detail: 'C#, TypeScript, SQL Server, PostgreSQL' },
    { label: 'B.Tech CGPA', value: '8.96 / 10', detail: 'Computer Science & Design' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adrta',
    role: 'Software Engineer',
    company: 'Adrta Technology Pvt. Ltd.',
    period: 'August 2026 – Present',
    current: true,
    type: 'Full-Time',
    location: 'Ahmedabad, India',
    highlights: [
      'Develop and enhance Zentixs TRACK, an enterprise Quality Management System (QMS), delivering features across CAPA, Deviation Management, Change Control, and Audit Management modules.',
      'Write and optimize SQL stored procedures and complex queries in SSMS for CRUD, workflow processing, and data retrieval; implement data access with Dapper and the Repository Pattern.',
      'Build RESTful APIs with ASP.NET Core Web API and C#, including business logic, validations, multi-level approval workflows, and audit trail functionality.',
      'Develop Angular components, services, and reactive forms; test APIs with Postman and Swagger, debug across UI, API, and database layers, and contribute to Agile sprints and code reviews.',
    ],
    stack: ['ASP.NET Core', 'C#', 'Angular', 'Dapper', 'SQL Server', 'SSMS', 'Swagger'],
  },
  {
    id: 'tatvasoft-trainee',
    role: 'Software Developer Trainee',
    company: 'TatvaSoft',
    period: 'January 2026 – June 2026',
    type: 'Traineeship',
    location: 'Ahmedabad, India',
    highlights: [
      'Developed two full-stack applications, HomeCare and Restaurant Management System (RMS), using ASP.NET Core Web API, Angular, and PostgreSQL with N-Layer Architecture.',
      'Designed PostgreSQL schemas, wrote optimized SQL queries, and implemented CRUD operations with Entity Framework Core.',
      'Collaborated in a 6-member Agile team with sprint planning, Git-based workflows, and structured code reviews.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'PostgreSQL', 'EF Core', 'N-Layer', 'SignalR'],
  },
  {
    id: 'tatvasoft-intern',
    role: 'Full Stack Developer Intern',
    company: 'TatvaSoft',
    period: 'May 2025 – June 2025',
    type: 'Internship',
    location: 'Ahmedabad, India',
    highlights: [
      'Built Virtual Community Support using Angular, ASP.NET Core, and PostgreSQL with 8+ responsive screens, JWT authentication, role-based access control, and RESTful APIs following N-Layer Architecture and the Repository Pattern.',
      'Designed the PostgreSQL database schema and wrote SQL queries for users, roles, and community posts.',
    ],
    stack: ['Angular', 'ASP.NET Core', 'PostgreSQL', 'JWT', 'RBAC', 'Repository Pattern'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'zentixs-track',
    index: '01',
    title: 'Zentixs TRACK',
    subtitle: 'Enterprise Quality Management System (QMS)',
    category: 'enterprise',
    stackLabel: 'ASP.NET Core · Angular · Dapper · SQL Server',
    periodContext: 'Enterprise Product · Adrta Technology',
    summary:
      'Enterprise QMS platform orchestrating CAPA, Deviation Management, Change Control, Workflow Approvals, and Audit Management with strict server-side traceability.',
    highlights: [
      'Built a stored-procedure-driven data access layer using Dapper and the Repository Pattern for high-throughput enterprise queries.',
      'Implemented multi-level approval workflows, server-side business validations, and granular audit trail tracking of user actions and data changes.',
      'Engineered modular Angular reactive forms and services integrated seamlessly with ASP.NET Core REST APIs.',
    ],
    tech: ['ASP.NET Core Web API', 'C#', 'Angular', 'Dapper', 'SQL Server', 'SSMS', 'Repository Pattern'],
    architecture: {
      backend: 'ASP.NET Core Web API (C#), Repository Pattern, Multi-level Approval Engine',
      frontend: 'Angular, Reactive Forms, Modular Services & Validations',
      database: 'Microsoft SQL Server with Stored Procedures & Optimized Queries via Dapper',
      integrations: 'Swagger (OpenAPI), Postman Verification, Audit Trail Logging',
    },
    previewType: 'qms',
  },
  {
    id: 'homecare',
    index: '02',
    title: 'HomeCare',
    subtitle: 'Service Booking & Management Platform',
    category: 'fullstack',
    stackLabel: 'ASP.NET Core · Angular · PostgreSQL · EF Core',
    periodContext: 'Full-Stack Platform · N-Layer Architecture',
    summary:
      'End-to-end service booking platform featuring secure JWT role-based APIs, real-time SignalR updates, response caching, payment checkout, and live route tracking.',
    highlights: [
      'Built secure RESTful APIs with JWT, role-based authorization, centralized exception handling, and logging middleware.',
      'Added SignalR real-time notifications and IMemoryCache caching to significantly reduce database load.',
      'Integrated Stripe payments, SendGrid OTP email verification, and Leaflet + Geoapify for GPS location, route visualization, distance calculation, and ETA.',
    ],
    tech: ['ASP.NET Core', 'Angular', 'PostgreSQL', 'EF Core', 'SignalR', 'IMemoryCache', 'Stripe', 'SendGrid', 'Leaflet', 'Geoapify'],
    architecture: {
      backend: 'ASP.NET Core Web API, N-Layer Architecture, JWT + RBAC, Centralized Middleware, IMemoryCache',
      frontend: 'Angular, RxJS, Reactive Forms, Interactive Map View',
      database: 'PostgreSQL with Entity Framework Core & Optimized Relational Schemas',
      integrations: 'SignalR, Stripe Payments, SendGrid OTP, Leaflet & Geoapify Routing',
    },
    previewType: 'homecare',
  },
  {
    id: 'rms',
    index: '03',
    title: 'Restaurant Management System (RMS)',
    subtitle: 'Multi-Portal Food Delivery Platform',
    category: 'fullstack',
    stackLabel: 'ASP.NET Core · Angular · PostgreSQL · SignalR · FCM',
    periodContext: 'Multi-Portal System · Dual API Services',
    summary:
      'Multi-portal food ordering and delivery ecosystem serving Admin, Customer, and Delivery Partner portals across two ASP.NET Core Web API services.',
    highlights: [
      'Architected Admin, Customer, and Delivery Partner portals backed by two coordinated ASP.NET Core Web API services.',
      'Implemented real-time order lifecycle tracking with SignalR, live GPS maps via Leaflet and Geoapify, and Firebase Cloud Messaging (FCM) push notifications.',
      'Integrated Twilio SMS for OTP-based pickup verification, Stripe checkout, and SMTP transactional emails.',
    ],
    tech: ['ASP.NET Core', 'Angular', 'PostgreSQL', 'SignalR', 'FCM', 'Twilio', 'Stripe', 'SMTP', 'Leaflet', 'Geoapify'],
    architecture: {
      backend: 'Two ASP.NET Core Web API Services, Role-Separated Endpoints, SignalR Hubs',
      frontend: 'Angular Multi-Portal Experience (Admin, Customer, Delivery Partner)',
      database: 'PostgreSQL Relational Schema with EF Core',
      integrations: 'Firebase Cloud Messaging, Twilio SMS OTP, Stripe, SMTP, Leaflet + Geoapify',
    },
    previewType: 'rms',
  },
  {
    id: 'medinventory',
    index: '04',
    title: 'MedInventory',
    subtitle: 'Smart Medical Inventory & Billing System',
    category: 'mern',
    stackLabel: 'MongoDB · Express.js · React.js · Node.js',
    periodContext: 'Full-Stack MERN Application',
    summary:
      'Smart medical store inventory and billing platform built with the MERN stack, featuring automated stock and expiry alerts, restocking recommendations, and multi-payment billing.',
    highlights: [
      'Built REST APIs with Node.js and Express.js backed by MongoDB for real-time inventory, batch tracking, and billing operations.',
      'Implemented automated low-stock and expiry alert notifications paired with smart restocking recommendations.',
      'Designed a responsive React.js interface with theme switching, analytics overview, and multi-payment billing support.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    architecture: {
      backend: 'Node.js & Express.js RESTful APIs',
      frontend: 'React.js Responsive Dashboard with Theme Switching & Billing UI',
      database: 'MongoDB Document Store for Inventory, Batches & Invoices',
      integrations: 'Automated Alert Engine, Restock Recommendation Logic, CSV Export',
    },
    previewType: 'medinventory',
  },
];

export interface EngineeringPillar {
  code: string;
  title: string;
  detail: string;
  tags: string[];
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    code: 'API · 01',
    title: 'N-Layer & Repository Architecture',
    detail:
      'Clean separation across Controllers, Services, and Data Access using ASP.NET Core Web API, Dapper stored procedures, and Entity Framework Core.',
    tags: ['SOLID', 'Dependency Injection', 'Middleware'],
  },
  {
    code: 'SQL · 02',
    title: 'Query Optimization & Schema Design',
    detail:
      'Stored-procedure-driven workflows, indexed relational schemas, and complex joins tuned across Microsoft SQL Server and PostgreSQL.',
    tags: ['SSMS', 'Stored Procedures', 'PostgreSQL'],
  },
  {
    code: 'SEC · 03',
    title: 'JWT Auth, RBAC & Real-Time Delivery',
    detail:
      'Role-based access control, OTP verification, SignalR live hubs, FCM push notifications, and IMemoryCache response optimization.',
    tags: ['JWT', 'SignalR', 'IMemoryCache'],
  },
  {
    code: 'AI · 04',
    title: 'LLM APIs & Model Context Protocol',
    detail:
      'Integrating LLM APIs, structured prompt engineering, and MCP-powered agent workflows into modern developer and business automation pipelines.',
    tags: ['MCP', 'LLM APIs', 'Workflow Agents'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend & Architecture',
    subtitle: 'APIs, ORM & Security',
    items: [
      'ASP.NET Core Web API',
      '.NET',
      'Entity Framework Core',
      'Dapper',
      'LINQ',
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'Role-Based Access Control',
      'SSO',
      'SignalR',
      'Dependency Injection',
      'Middleware',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'SPA Frameworks & UI',
    items: [
      'Angular',
      'RxJS',
      'Reactive Forms',
      'Angular Material',
      'React.js',
      'Bootstrap',
      'Tailwind CSS',
      'Responsive Web Design',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & SQL',
    subtitle: 'Modeling & Optimization',
    items: [
      'Microsoft SQL Server',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Stored Procedures',
      'Complex Queries & Joins',
      'Query Optimization',
      'Schema Design',
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core Programming',
    items: ['C#', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3', 'C', 'C++'],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    subtitle: 'Agentic & LLM Workflows',
    items: [
      'LLM API Integration',
      'Prompt Engineering',
      'Model Context Protocol (MCP)',
      'AI Agents',
      'Workflow Automation',
      'AI-Assisted Development',
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations & Services',
    subtitle: 'Payments, Messaging & Maps',
    items: [
      'Stripe',
      'Twilio',
      'SendGrid',
      'SMTP',
      'Firebase Cloud Messaging (FCM)',
      'Leaflet',
      'Geoapify',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tooling',
    subtitle: 'Workflow & Verification',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Visual Studio',
      'VS Code',
      'SSMS',
      'Postman',
      'Swagger (OpenAPI)',
      'Render',
    ],
  },
  {
    id: 'concepts',
    title: 'Engineering Concepts',
    subtitle: 'Design & Delivery',
    items: [
      'OOP',
      'SOLID Principles',
      'Repository Pattern',
      'N-Layer Architecture',
      'Async Programming',
      'Agile / Scrum',
      'SDLC',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science and Design',
    institution: 'G H Patel College of Engineering and Technology, Anand, Gujarat',
    period: '2022 – 2026',
    score: 'CGPA: 8.96 / 10',
  },
  {
    degree: 'Higher Secondary (HSC)',
    institution: 'V B N Shah Jeevanbharti Kumarbhavan Uchchatar Madhyamik School, Surat',
    period: '2020 – 2022',
    score: '80.92%',
  },
  {
    degree: 'Secondary School (SSC)',
    institution: 'V B N Shah Jeevanbharti Kumarbhavan Uchchatar Madhyamik School, Surat',
    period: '2020',
    score: '88.67%',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Smart India Hackathon 2024',
    event: 'National Level Hackathon — Full Stack Web Development',
    year: '2024',
    description:
      'Participated in Smart India Hackathon 2024 under the Full Stack Web Development track, collaborating on end-to-end problem solving and rapid web application delivery.',
  },
];
