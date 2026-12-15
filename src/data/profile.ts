export interface SocialLink {
  id: 'linkedin' | 'github' | 'youtube' | 'email';
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'expertise', label: 'Expertise', href: '/expertise' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'creative-work', label: 'Creative Work', href: '/creative-work' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const PROFILE = {
  brandLogo: 'IMESH.',
  name: 'Imesh Harshana',
  portfolioYear: '2026',
  title: 'Digital Creator | Web Developer | Creative Thinker',
  heroLabel: "HELLO, I'M IMESH HARSHANA",
  heroHeadline: ['BUILDING DIGITAL', 'EXPERIENCES.'],
  heroSecondaryHeadline: ['CREATING CONTENT.', 'DEVELOPING IDEAS.'],
  heroDescription:
    'I am an Information Technology undergraduate passionate about web development, digital content creation and creative problem-solving.',
  brandStatement: [
    'I BUILD DIGITAL EXPERIENCES.',
    'I CREATE CONTENT.',
    'I DEVELOP IDEAS INTO REALITY.',
  ],
  supportingStatement:
    'Combining technology, creativity and digital storytelling to build meaningful digital experiences and engaging online platforms.',
  portraitAsset: '/assets/profile/imesh-portrait.jpg',
  cvAsset: '/assets/cv/Imesh-Harshana-CV.pdf',
  location: 'Malabe, Sri Lanka',
  phone: '+94 786 718 562',
  phoneHref: 'tel:+94786718562',
  email: 'imesh0940@gmail.com',
  emailHref: 'mailto:imesh0940@gmail.com',
};

export const ABOUT_CONTENT = {
  headline: 'TECHNOLOGY MEETS CREATIVITY.',
  paragraphs: [
    'I am an Information Technology undergraduate at Sri Lanka Institute of Information Technology (SLIIT), expected to graduate in 2027.',
    'I am passionate about building digital platforms, developing websites, creating educational content and exploring digital marketing.',
    'As the founder of KuppiLab, I plan, create and publish educational content for university students across Sri Lanka.',
    'I also develop and maintain live websites, including KuppiLab and ND Apparel.',
    'My goal is to combine technical expertise and creative thinking to create valuable digital experiences.',
  ],
  highlights: [
    { label: 'Academic Track', value: 'SLIIT IT Undergraduate' },
    { label: 'Platform Founded', value: 'KuppiLab Founder' },
    { label: 'Engineering', value: 'Web Developer' },
    { label: 'Media & Storytelling', value: 'Digital Content Creator' },
  ],
};

export const EDUCATION = {
  degree: 'B.Sc. (Hons) in Information Technology',
  institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
  period: '2023 – Expected 2027',
  location: 'Malabe, Sri Lanka',
  coursework: [
    'Web Technologies',
    'Software Engineering',
    'Business Analysis',
    'Database Management Systems',
    'Object-Oriented Programming',
  ],
};

/**
 * Centralized social destinations.
 * Replace placeholder URLs with exact live profile links once provided.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Imesh Harshana',
    href: 'https://www.linkedin.com/',
    isPlaceholder: true,
    placeholderNote: 'Update with your exact LinkedIn profile URL in src/data/profile.ts',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Imesh-Bandara',
    href: 'https://github.com/Imesh-Bandara',
    isPlaceholder: false,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@KuppiLab',
    href: 'https://www.youtube.com/@KuppiLab',
    isPlaceholder: false,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'imesh0940@gmail.com',
    href: 'mailto:imesh0940@gmail.com',
    isPlaceholder: false,
  },
];
