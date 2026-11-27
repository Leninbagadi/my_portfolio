export const VISITOR_MODES = {
  RECRUITER: 'recruiter',
  CLIENT: 'client',
  PARTNER: 'partner',
};

export const PERSONA_CONFIG = {
  [VISITOR_MODES.RECRUITER]: {
    badge: 'Open to Software Engineering Roles',
    eyebrow: 'FULL-STACK DEVELOPER • JAVA & REACT',
    headline: 'I build reliable backend systems and clean web applications.',
    subtext:
      'Hands-on experience developing production attendance, task, and workflow software using Java, Spring Boot, React, and SQL Server. Focused on readable code, solid database design, and getting features shipped.',
    primaryAction: 'See My Work',
    secondaryAction: 'Contact Me',
    stats: [
      { label: 'Backend', value: 'Java & Spring Boot' },
      { label: 'Frontend', value: 'React & Tailwind' },
      { label: 'Database', value: 'MS SQL & MySQL' },
    ],
  },
  [VISITOR_MODES.CLIENT]: {
    badge: 'Available for Freelance Projects',
    eyebrow: 'WEB & PRODUCT DEVELOPMENT',
    headline: 'Custom websites, booking portals, and internal tools built from scratch.',
    subtext:
      'Whether you need a business portfolio, a client booking system, or a custom dashboard, I handle the UI, backend API, database, and deployment with clear updates at every step.',
    primaryAction: 'Start a Project',
    secondaryAction: 'View Past Builds',
    stats: [
      { label: 'Build Scope', value: 'UI + API + Database' },
      { label: 'Communication', value: 'Direct & Transparent' },
      { label: 'Reply Time', value: 'Under 12 Hours' },
    ],
  },
  [VISITOR_MODES.PARTNER]: {
    badge: 'White-Label Development Partner',
    eyebrow: 'AGENCY & STARTUP COLLABORATION',
    headline: 'Extra full-stack engineering capacity under your brand.',
    subtext:
      'I partner with startups and small agencies to build client web apps quietly behind the scenes—clean Git repositories, clear documentation, and straightforward handoff.',
    primaryAction: 'Discuss Collaboration',
    secondaryAction: 'See Past Builds',
    stats: [
      { label: 'Ownership', value: '100% White-Label' },
      { label: 'Handoff', value: 'Clean Git & Docs' },
      { label: 'Confidentiality', value: 'NDA Ready' },
    ],
  },
};

export const PROJECTS_DATA = [
  {
    id: 'attendance-management-system',
    title: 'Attendance & Shift Management System',
    category: 'Enterprise Software',
    tags: ['React.js', 'Java', 'Spring Boot', 'MS SQL Server', 'RBAC'],
    summary:
      'Built an internal attendance and shift-tracking platform with role-based access control, automated shift rules, and daily reporting dashboards for HR and operations teams.',
    metrics: 'Replaced manual attendance spreadsheets with automated shift logs',
    reviews: [],
  },
  {
    id: 'task-management-system',
    title: 'Department Task Management System',
    category: 'Internal Operations',
    tags: ['React.js', 'Java', 'Spring Boot', 'MS SQL Server'],
    summary:
      'Developed a department-level task assignment and status tracking tool allowing team leads to assign work, monitor deadlines, and generate progress reports.',
    metrics: 'Centralized task tracking across departments with role-based permissions',
    reviews: [],
  },
  {
    id: 'cinematography-booking-portal',
    title: 'Cinematography Portfolio & Event Booking Site',
    category: 'Client Web App',
    tags: ['React (Vite)', 'Spring Boot', 'SQL Server', 'Admin Panel'],
    summary:
      'Created a photography and videography showcase with an online event slot booking flow and a private admin dashboard for uploading and organizing media.',
    metrics: 'Direct online slot inquiries with self-managed gallery uploads',
    reviews: [],
  },
  {
    id: 'file-transfer-dashboard',
    title: 'Cross-Device File Transfer Dashboard',
    category: 'Cloud Web App',
    tags: ['React (Vite)', 'Supabase', 'Netlify'],
    summary:
      'Built a browser-based file transfer tool that lets users upload files quickly from any device while restricting file retrieval to an authenticated admin view.',
    metrics: 'Fast browser uploads backed by cloud storage buckets',
    reviews: [],
  },
];