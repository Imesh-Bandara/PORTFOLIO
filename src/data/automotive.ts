export const CONCEPT_DISCLAIMER =
  'CONCEPT DESIGN – NOT AN OFFICIAL STERLING CAMPAIGN.';

export interface CampaignPillar {
  id: string;
  number: string;
  title: string;
  format: string;
  description: string;
  visualDirection: string;
  image: string;
}

export interface SocialMockupConcept {
  id: 'ig-post' | 'fb-promo' | 'ig-reel' | 'tiktok-concept' | 'yt-thumb';
  platform: string;
  formatLabel: string;
  aspectClass: string;
  headline: string;
  subcopy: string;
  cta: string;
  captionPreview: string;
  image: string;
}

export interface CalendarDay {
  day: string;
  shortDay: string;
  pillar: string;
  format: string;
  title: string;
  hook: string;
  objective: string;
  deliverable: string;
}

export const AUTOMOTIVE_CAMPAIGN = {
  sectionTitle: 'WHAT I WOULD CREATE FOR AN AUTOMOTIVE BRAND.',
  campaignTitle: 'CARE BEYOND THE DRIVE.',
  disclaimerBanner:
    'Independent Conceptual Portfolio Showcase prepared to demonstrate creative direction and digital marketing thinking. Not completed work for, endorsed by, or affiliated with Sterling Automobiles Lanka (Pvt) Ltd.',
  intro:
    'A black, white, and metallic gold editorial campaign concept structured to elevate automotive after-sales trust, service transparency, and multi-branch visibility across social platforms.',
};

export const CAMPAIGN_PILLARS: CampaignPillar[] = [
  {
    id: 'maintenance-tips',
    number: '01',
    title: 'Vehicle Maintenance Tips',
    format: 'Short Educational Reels (30–45s)',
    description:
      'Crisp, technician-backed educational Reels explaining why timely fluid checks, brake inspections, and seasonal servicing protect long-term engine health.',
    visualDirection: 'Macro studio shots, bold gold callout text, split-screen warning signs.',
    image: '/assets/automotive/service-showcase.jpg',
  },
  {
    id: 'detailing-transformations',
    number: '02',
    title: 'Detailing Transformations',
    format: 'Before & After Video Concepts',
    description:
      'High-contrast paint correction, ceramic gloss, and interior restoration reveals timed to rhythmic transitions for high watch-through completion.',
    visualDirection: 'Dark studio rim lighting, swipe wipe transitions, reflections on obsidian paint.',
    image: '/assets/automotive/detailing-concept.jpg',
  },
  {
    id: 'customer-experiences',
    number: '03',
    title: 'Customer Experiences',
    format: 'Testimonial Storyboard Concepts',
    description:
      'Structured interview prompts designed to capture genuine vehicle-owner handover stories, clarity of service estimates, and peace-of-mind journeys.',
    visualDirection: 'Warm key light portrait framing, clean lower-third typography (concept template only).',
    image: '/assets/automotive/maintenance-bay.jpg',
  },
  {
    id: 'service-promotions',
    number: '04',
    title: 'Service Promotions',
    format: 'High-Contrast Social Ad Graphics',
    description:
      'Editorial promotional cards highlighting periodic inspection packages, transparent checklists, and seasonal readiness offers.',
    visualDirection: 'Obsidian #090909 canvas, crisp white specs, selective metallic gold borders.',
    image: '/assets/automotive/detailing-concept.jpg',
  },
  {
    id: 'behind-the-scenes',
    number: '05',
    title: 'Behind the Scenes',
    format: 'Workshop & Technician Spotlights',
    description:
      'Humanizing precision diagnostics by spotlighting workshop bays, calibration checks, and step-by-step service bay discipline.',
    visualDirection: 'Handheld cinematic b-roll, shallow depth-of-field tool & diagnostic bay visuals.',
    image: '/assets/automotive/maintenance-bay.jpg',
  },
  {
    id: 'branch-awareness',
    number: '06',
    title: 'Branch Awareness',
    format: 'Location-Based Awareness Creatives',
    description:
      'Localized visual templates tailored per service branch — showcasing bay capacity, landmark directions, and booking hours.',
    visualDirection: 'Clean geo-pin badge overlays, branch service highlights, quick-action booking CTA.',
    image: '/assets/automotive/service-showcase.jpg',
  },
];

export const SOCIAL_MOCKUPS: SocialMockupConcept[] = [
  {
    id: 'ig-post',
    platform: 'Instagram Post',
    formatLabel: 'Editorial Carousel Cover · 4:5',
    aspectClass: 'aspect-[4/5]',
    headline: 'PRECISION IS NOT AN OPTION.',
    subcopy: '5-Point Brake & Suspension Inspection Guide Before Long Highway Drives.',
    cta: 'Swipe for Checklist',
    captionPreview:
      'Regular preventive checks protect both performance and safety. Save this 5-point pre-drive checklist for your next periodic service.',
    image: '/assets/automotive/service-showcase.jpg',
  },
  {
    id: 'fb-promo',
    platform: 'Facebook Promo',
    formatLabel: 'Promotional Graphic · 16:10',
    aspectClass: 'aspect-[16/10]',
    headline: 'COMPLETE PERIODIC CARE PACKAGE.',
    subcopy: 'Full Diagnostic Scan · Fluid & Filter Check · Underbody Safety Inspection.',
    cta: 'Book Service Slot',
    captionPreview:
      'Transparent diagnostics and scheduled care built around reliability. Reserve your preferred bay slot at your nearest service branch.',
    image: '/assets/automotive/maintenance-bay.jpg',
  },
  {
    id: 'ig-reel',
    platform: 'Instagram Reel Cover',
    formatLabel: 'Vertical Reel Cover · 9:16',
    aspectClass: 'aspect-[9/14]',
    headline: 'BEFORE → MIRROR FINISH.',
    subcopy: 'Multi-Stage Paint Correction & Ceramic Protection Concept.',
    cta: 'Watch Transformation',
    captionPreview:
      'From swirl marks to deep obsidian clarity — how controlled studio lighting and multi-stage polishing restore factory depth.',
    image: '/assets/automotive/detailing-concept.jpg',
  },
  {
    id: 'tiktok-concept',
    platform: 'TikTok Concept',
    formatLabel: 'Short-Form Hook Frame · 9:16',
    aspectClass: 'aspect-[9/14]',
    headline: '3 SIGNS YOUR CAR NEEDS AN ALIGNMENT.',
    subcopy: '25-Second Workshop Breakdown for Everyday Drivers.',
    cta: 'Follow for Auto Tips',
    captionPreview:
      'Fast-paced educational series designed for high retention: Hook in first 2 seconds, visual demo in the bay, clear takeaway.',
    image: '/assets/automotive/maintenance-bay.jpg',
  },
  {
    id: 'yt-thumb',
    platform: 'YouTube Thumbnail',
    formatLabel: 'Long-Form Feature · 16:9',
    aspectClass: 'aspect-video',
    headline: 'INSIDE A FULL DIAGNOSTIC CHECK.',
    subcopy: 'Step-by-Step Workshop Walkthrough & Maintenance Roadmap.',
    cta: 'Full Episode Concept',
    captionPreview:
      'Long-form trust-building video concept demonstrating workshop standards, diagnostic equipment, and transparent inspection reporting.',
    image: '/assets/automotive/detailing-concept.jpg',
  },
];

export const WEEKLY_CONTENT_CALENDAR: CalendarDay[] = [
  {
    day: 'Monday',
    shortDay: 'MON',
    pillar: 'Vehicle Maintenance Tips',
    format: 'Educational Reel',
    title: 'Educational Vehicle Maintenance Reel',
    hook: '"Ignoring this dashboard indicator can double repair costs within 1,000 km."',
    objective: 'Drive saves & shares by delivering practical preventive care value at the start of the week.',
    deliverable: '35s vertical video with bold gold kinetic captions & checklist summary.',
  },
  {
    day: 'Tuesday',
    shortDay: 'TUE',
    pillar: 'Service Promotions',
    format: 'Promotional Post',
    title: 'Automotive Service Promotional Post',
    hook: 'Clear visual breakdown of a periodic maintenance & diagnostic service package.',
    objective: 'Convert engaged followers into service bay inquiries with transparent service scope.',
    deliverable: 'High-contrast black & gold single graphic + branch booking callout.',
  },
  {
    day: 'Wednesday',
    shortDay: 'WED',
    pillar: 'Behind the Scenes',
    format: 'Workshop Reel / Carousel',
    title: 'Behind-the-Scenes Workshop Content',
    hook: 'Inside the diagnostic bay: precision tools, calibration checks, and technician workflow.',
    objective: 'Build brand credibility and workshop transparency without hard selling.',
    deliverable: '4-frame carousel or 25s atmospheric workshop b-roll montage.',
  },
  {
    day: 'Thursday',
    shortDay: 'THU',
    pillar: 'Audience Engagement',
    format: 'Interactive Stories / Poll',
    title: 'Interactive Automotive Quiz or Poll',
    hook: '"How often should brake fluid be inspected in tropical driving conditions?"',
    objective: 'Boost story replies, audience interaction, and informal market insight gathering.',
    deliverable: '3-slide Story sequence: Poll → Answer Reveal → Mini Maintenance Tip.',
  },
  {
    day: 'Friday',
    shortDay: 'FRI',
    pillar: 'Detailing Transformations',
    format: 'Before & After Reel',
    title: 'Before-and-After Detailing Reel',
    hook: 'Dramatic split-lighting reveal of swirl removal & deep obsidian gloss restoration.',
    objective: 'Maximize organic reach and watch-time through visually satisfying transformation pacing.',
    deliverable: '20s beat-synced Reel + high-gloss Reel cover card.',
  },
  {
    day: 'Saturday',
    shortDay: 'SAT',
    pillar: 'Customer Experiences',
    format: 'Story Concept / Handover',
    title: 'Customer Experience or Testimonial Concept',
    hook: 'Concept framework for real driver handover reflections (placeholder template — no fabricated quotes).',
    objective: 'Reinforce human trust and service satisfaction ahead of weekend errands.',
    deliverable: 'Portrait story interview template with clean editorial caption layout.',
  },
  {
    day: 'Sunday',
    shortDay: 'SUN',
    pillar: 'Weekly Tips & Engagement',
    format: 'Carousel / Community Post',
    title: 'Weekly Automotive Tips & Engagement Content',
    hook: '"Sunday 5-Minute Driveway Check" — tire pressure, wiper blades, and fluid levels.',
    objective: 'Encourage weekend vehicle care habits and invite followers to comment questions.',
    deliverable: '5-slide minimalist gold-on-black checklist graphic + Q&A prompt.',
  },
];
