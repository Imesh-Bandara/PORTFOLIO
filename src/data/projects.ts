export interface ProjectCaseStudy {
  number: string;
  id: string;
  title: string;
  category: string;
  role: string;
  status: string;
  description: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
  highlights: { label: string; detail: string }[];
  assets: {
    desktopScreenshot: string;
    mobileScreenshot?: string;
    secondaryVisuals: { label: string; path: string; note: string }[];
  };
  links: {
    liveUrl?: string;
    liveIsPlaceholder?: boolean;
    repoUrl?: string;
    repoIsPlaceholder?: boolean;
  };
  mockupTheme: 'kuppilab' | 'nd-apparel' | 'air-bc';
  isLogoCard?: boolean;
}

export interface WebAppBuild {
  id: string;
  title: string;
  context: 'Academic Build' | 'Freelance / Practice Build';
  focus: string;
  stack: string[];
  summary: string;
}

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    number: '01',
    id: 'kuppilab',
    title: 'KUPPILAB',
    category: 'Educational Platform | Content Creation | YouTube',
    role: 'Founder & Content Creator',
    status: 'Live in Production',
    description:
      'An educational platform created to provide accessible learning resources and tutorial videos for university students across Sri Lanka.',
    summary:
      'Founded and engineered end-to-end as both a live web learning hub and a structured YouTube educational initiative, integrating the YouTube API alongside data-informed content iteration via YouTube Studio Analytics.',
    responsibilities: [
      'Founded the platform',
      'Planned educational video content',
      'Recorded and published videos',
      'Monitored YouTube Studio analytics',
      'Improved content based on audience performance',
      'Developed the educational website',
      'Integrated YouTube API',
    ],
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'YouTube API', 'YouTube Studio Analytics'],
    highlights: [
      { label: 'Architecture', detail: 'Responsive web portal paired with dynamic YouTube API feeds' },
      { label: 'Audience Focus', detail: 'Designed for Sri Lankan university undergraduates' },
      { label: 'Iteration Loop', detail: 'Video pacing & topics refined using Studio retention insights' },
    ],
    assets: {
      desktopScreenshot: '/assets/projects/kuppilab/kuppilab-logo.jpg',
      mobileScreenshot: '/assets/projects/kuppilab/kuppilab-logo.jpg',
      secondaryVisuals: [
        {
          label: 'YouTube Video Thumbnails',
          path: '/assets/projects/kuppilab/thumbnails.png',
          note: 'Replace with actual KuppiLab tutorial thumbnails',
        },
        {
          label: 'YouTube Studio Analytics Snapshot',
          path: '/assets/projects/kuppilab/analytics.png',
          note: 'Replace with actual YouTube Studio analytics screenshot',
        },
      ],
    },
    links: {
      liveUrl: 'https://kuppilab.com',
      liveIsPlaceholder: true,
      repoUrl: 'https://github.com/Imesh-Bandara',
      repoIsPlaceholder: true,
    },
    mockupTheme: 'kuppilab',
    isLogoCard: true,
  },
  {
    number: '02',
    id: 'nd-apparel',
    title: 'ND APPAREL',
    category: 'E-Commerce | Web Development',
    role: 'Full-Stack Developer & Website Manager',
    status: 'Live in Production',
    description:
      'A customer-facing e-commerce platform with product catalogues, shopping cart, order management and administration features.',
    summary:
      'Built and maintained for live retail operations — balancing clean storefront presentation for apparel shoppers with practical admin tools for catalog updates, order tracking, and cPanel hosting reliability.',
    responsibilities: [
      'Website development',
      'Responsive UI',
      'Product catalogue',
      'Shopping cart',
      'Order management',
      'Admin functionality',
      'Live hosting and maintenance',
    ],
    stack: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'MySQL', 'Bootstrap', 'cPanel'],
    highlights: [
      { label: 'Storefront UX', detail: 'Filterable apparel catalogue & intuitive cart flow' },
      { label: 'Operations', detail: 'Custom admin panel for inventory & order processing' },
      { label: 'Production Ops', detail: 'Ongoing cPanel hosting, updates & uptime maintenance' },
    ],
    assets: {
      desktopScreenshot: '/assets/projects/nd-apparel/desktop.jpg',
      mobileScreenshot: '/assets/projects/nd-apparel/desktop.jpg',
      secondaryVisuals: [
        {
          label: 'Admin & Order Management View',
          path: '/assets/projects/nd-apparel/admin.png',
          note: 'Replace with actual ND Apparel dashboard screenshot',
        },
      ],
    },
    links: {
      liveUrl: 'https://ndapparel.lk',
      liveIsPlaceholder: true,
      repoUrl: 'https://github.com/Imesh-Bandara',
      repoIsPlaceholder: true,
    },
    mockupTheme: 'nd-apparel',
  },
  {
    number: '03',
    id: 'air-b-c',
    title: 'SMART TOUR MANAGEMENT SYSTEM – AIR B & C',
    category: 'Project Management | Software Development',
    role: 'Project Lead & System Designer',
    status: 'Academic Milestone Project',
    description:
      'A tour booking and transportation management platform designed to support booking operations and transportation coordination.',
    summary:
      'Led system architecture, requirement analysis, and cross-team milestone execution to unify tour package scheduling, fleet/transport dispatch, and booking workflows in a structured software platform.',
    responsibilities: [
      'System design',
      'Requirement analysis',
      'Team task coordination',
      'Project milestones',
      'Development planning',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB', 'System Architecture', 'Requirement Analysis'],
    highlights: [
      { label: 'Leadership', detail: 'Coordinated team tasks, sprints & academic milestones' },
      { label: 'System Design', detail: 'Mapped booking workflows & transport allocation entities' },
      { label: 'Documentation', detail: 'Structured requirements & modular feature planning' },
    ],
    assets: {
      desktopScreenshot: '/assets/projects/air-b-c/desktop.jpg',
      mobileScreenshot: '/assets/projects/air-b-c/desktop.jpg',
      secondaryVisuals: [
        {
          label: 'System Architecture & Booking Flow',
          path: '/assets/projects/air-b-c/architecture.png',
          note: 'Replace with actual Smart Tour Management System screenshot',
        },
      ],
    },
    links: {
      repoUrl: 'https://github.com/Imesh-Bandara',
      repoIsPlaceholder: true,
    },
    mockupTheme: 'air-bc',
  },
];

export const ADDITIONAL_WEB_APPS: WebAppBuild[] = [
  {
    id: 'app-1',
    title: 'Full-Stack Inventory & Order Portal',
    context: 'Academic Build',
    focus: 'CRUD workflows, role-based access & relational DB modeling',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
    summary: 'Structured inventory tracking interface with supplier logs and invoice generation.',
  },
  {
    id: 'app-2',
    title: 'Interactive Student Study Planner',
    context: 'Academic Build',
    focus: 'Frontend state management & modular UI components',
    stack: ['React.js', 'Tailwind CSS', 'Firebase'],
    summary: 'Module-by-module task board designed around semester deadlines and Kuppi revision blocks.',
  },
  {
    id: 'app-3',
    title: 'RESTful Service Booking Engine',
    context: 'Academic Build',
    focus: 'API design, validation & booking conflict prevention',
    stack: ['Node.js', 'MongoDB', 'JavaScript'],
    summary: 'Slot-based reservation backend supporting time-window checks and status workflows.',
  },
  {
    id: 'app-4',
    title: 'Responsive Business Landing Architecture',
    context: 'Freelance / Practice Build',
    focus: 'Editorial layout, fast load performance & SEO markup',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    summary: 'Conversion-focused service showcase structured with semantic headings and clean mobile breakpoints.',
  },
  {
    id: 'app-5',
    title: 'YouTube Resource Aggregator Prototype',
    context: 'Freelance / Practice Build',
    focus: 'External API integration & dynamic playlist filtering',
    stack: ['React.js', 'YouTube API', 'CSS3'],
    summary: 'Searchable video catalog pulling live metadata and structured lesson categories.',
  },
  {
    id: 'app-6',
    title: 'Database-Driven Staff & Task Tracker',
    context: 'Academic Build',
    focus: 'PostgreSQL schema design & milestone reporting',
    stack: ['Node.js', 'PostgreSQL', 'React.js'],
    summary: 'Internal coordination utility for assigning deliverables and tracking completion states.',
  },
];
