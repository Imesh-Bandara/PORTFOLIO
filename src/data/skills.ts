export type SkillLevel = 'practical' | 'foundational';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  context?: string;
}

export interface SkillCategory {
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  skills: SkillItem[];
}

export interface ToolItem {
  name: string;
  role: string;
}

export interface ToolGroup {
  id: string;
  category: string;
  tagline: string;
  tools: ToolItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    code: 'A',
    title: 'Web Development',
    subtitle: 'Full-Stack & Interface Engineering',
    summary:
      'Building responsive, maintainable web applications from component architecture to server-side logic.',
    skills: [
      { name: 'HTML5', level: 'practical' },
      { name: 'CSS3', level: 'practical' },
      { name: 'JavaScript', level: 'practical' },
      { name: 'React.js', level: 'practical' },
      { name: 'Node.js', level: 'practical' },
      { name: 'PHP', level: 'practical' },
      { name: 'Bootstrap', level: 'practical' },
      { name: 'Tailwind CSS', level: 'practical' },
    ],
  },
  {
    code: 'B',
    title: 'Website Management',
    subtitle: 'Operations, Deployment & Reliability',
    summary:
      'Managing live production websites including hosting environments, version control, and ongoing updates.',
    skills: [
      { name: 'cPanel', level: 'practical' },
      { name: 'Git', level: 'practical' },
      { name: 'GitHub', level: 'practical' },
      { name: 'Website Deployment', level: 'practical' },
      { name: 'Hosting Management', level: 'practical' },
      { name: 'Website Maintenance', level: 'practical' },
      { name: 'Responsive Design', level: 'practical' },
    ],
  },
  {
    code: 'C',
    title: 'Content Creation',
    subtitle: 'Video Production & Visual Design',
    summary:
      'End-to-end educational media production from topic planning and recording to editing and channel publishing.',
    skills: [
      { name: 'YouTube Content Creation', level: 'practical' },
      { name: 'Video Recording', level: 'practical' },
      { name: 'Video Publishing', level: 'practical' },
      { name: 'Content Planning', level: 'practical' },
      { name: 'Audience Engagement', level: 'practical' },
      { name: 'YouTube Studio Analytics', level: 'practical' },
      { name: 'Figma', level: 'practical' },
      { name: 'Canva', level: 'practical' },
      { name: 'CapCut', level: 'practical' },
    ],
  },
  {
    code: 'D',
    title: 'Digital Marketing',
    subtitle: 'Strategy, Analytics & Growth Foundations',
    summary:
      'Combining organic content strategy and audience analysis with foundational paid social and search knowledge.',
    skills: [
      { name: 'Social Media Content Planning', level: 'practical' },
      { name: 'Audience Research', level: 'practical' },
      { name: 'Content Strategy', level: 'practical' },
      { name: 'Social Media Engagement', level: 'practical' },
      {
        name: 'Basic Facebook Ads Knowledge',
        level: 'foundational',
        context: 'Conceptual campaign structure, audience targeting basics & ad format familiarity',
      },
      { name: 'Performance Analysis', level: 'practical' },
      {
        name: 'SEO Fundamentals',
        level: 'foundational',
        context: 'On-page metadata, semantic HTML, keyword structure & discoverability basics',
      },
    ],
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: 'development',
    category: 'Development',
    tagline: 'Frontend, backend & markup languages',
    tools: [
      { name: 'React.js', role: 'Interactive component UIs & SPAs' },
      { name: 'JavaScript', role: 'Application logic & API integration' },
      { name: 'PHP', role: 'Server-side web backends & CRUD systems' },
      { name: 'HTML', role: 'Semantic, accessible page structure' },
      { name: 'CSS', role: 'Responsive layouts & visual systems' },
      { name: 'Node.js', role: 'Runtime & server-side tooling' },
    ],
  },
  {
    id: 'design',
    category: 'Design',
    tagline: 'Interface prototyping & campaign graphics',
    tools: [
      { name: 'Figma', role: 'UI wireframes, layouts & design systems' },
      { name: 'Canva', role: 'Thumbnails, social graphics & visual decks' },
    ],
  },
  {
    id: 'video',
    category: 'Video',
    tagline: 'Short-form & educational editing',
    tools: [
      { name: 'CapCut', role: 'Tutorial pacing, captions & Reel edits' },
    ],
  },
  {
    id: 'hosting',
    category: 'Hosting',
    tagline: 'Source control & production deployment',
    tools: [
      { name: 'cPanel', role: 'Shared hosting, domains & live site ops' },
      { name: 'Git', role: 'Branching, commits & release tracking' },
      { name: 'GitHub', role: 'Code repositories & collaboration' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    tagline: 'Relational & document data stores',
    tools: [
      { name: 'MySQL', role: 'Structured relational schemas & queries' },
      { name: 'PostgreSQL', role: 'Robust SQL data modeling' },
      { name: 'MongoDB', role: 'Flexible document collections' },
      { name: 'Firebase', role: 'Realtime data, auth & cloud services' },
    ],
  },
  {
    id: 'analytics',
    category: 'Analytics',
    tagline: 'Content performance & retention insights',
    tools: [
      { name: 'YouTube Studio Analytics', role: 'Watch time, CTR & audience retention review' },
    ],
  },
];
