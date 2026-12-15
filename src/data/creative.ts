export interface CreativeVideoSlot {
  id: string;
  tag: string;
  title: string;
  format: string;
  publishedDate: string;
  objective: string;
  thumbnailAsset: string;
  fallbackThumbnailAsset: string;
  youtubeVideoId: string;
  youtubeUrl: string;
}

export interface ProductionStage {
  step: string;
  title: string;
  detail: string;
  tool: string;
}

export const CREATIVE_SHOWCASE = {
  headline: 'CONTENT THAT CONNECTS.',
  subheadline:
    'Building KuppiLab (@KuppiLab) taught me how to turn complex undergraduate IT modules into clear, engaging visual lessons — and refine every release using YouTube Studio Analytics.',
  channelUrl: 'https://www.youtube.com/@KuppiLab',
  channelHandle: '@KuppiLab',
  channelIsPlaceholder: false,
  note: 'All video cards below pull directly from the live @KuppiLab YouTube channel and open interactive embedded playback. Real analytics screenshot slots remain ready for YouTube Studio captures — zero invented view or subscriber counts are displayed.',
};

export const KUPPILAB_VIDEO_SLOTS: CreativeVideoSlot[] = [
  {
    id: 'vid-01',
    tag: 'CLOUD COMPUTING',
    title: 'Cloud Database & Analytics Services | lecture 8',
    format: 'KuppiLab Lecture Series',
    publishedDate: 'Sep 2026',
    objective:
      'Breaks down cloud database models, managed analytics pipelines, and real-world architecture trade-offs for IT undergraduates.',
    thumbnailAsset: 'https://i.ytimg.com/vi/Ii-5i_xBRgI/maxresdefault.jpg',
    fallbackThumbnailAsset: 'https://i.ytimg.com/vi/Ii-5i_xBRgI/hqdefault.jpg',
    youtubeVideoId: 'Ii-5i_xBRgI',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ii-5i_xBRgI',
  },
  {
    id: 'vid-02',
    tag: 'CLOUD COMPUTING',
    title: 'Cloud Security & Monitoring | Lecture 7',
    format: 'KuppiLab Lecture Series',
    publishedDate: 'Sep 2026',
    objective:
      'Explains cloud security controls, identity boundaries, and operational monitoring concepts in an exam-ready format.',
    thumbnailAsset: 'https://i.ytimg.com/vi/LSemYPAxWxQ/maxresdefault.jpg',
    fallbackThumbnailAsset: 'https://i.ytimg.com/vi/LSemYPAxWxQ/hqdefault.jpg',
    youtubeVideoId: 'LSemYPAxWxQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=LSemYPAxWxQ',
  },
  {
    id: 'vid-03',
    tag: 'CLOUD COMPUTING',
    title: 'Cloud High Availability & Disaster Recovery | Lecture 6',
    format: 'KuppiLab Lecture Series',
    publishedDate: 'Sep 2026',
    objective:
      'Walks through failover architectures, redundancy design, and disaster recovery strategies clearly for university learners.',
    thumbnailAsset: 'https://i.ytimg.com/vi/AQM-XVJZ2KY/maxresdefault.jpg',
    fallbackThumbnailAsset: 'https://i.ytimg.com/vi/AQM-XVJZ2KY/hqdefault.jpg',
    youtubeVideoId: 'AQM-XVJZ2KY',
    youtubeUrl: 'https://www.youtube.com/watch?v=AQM-XVJZ2KY',
  },
  {
    id: 'vid-04',
    tag: 'CLOUD COMPUTING',
    title: 'Introduction To Cloud Computing | Lecture 01',
    format: 'Foundational Lecture',
    publishedDate: 'Aug 2026',
    objective:
      'Sets the conceptual foundation of cloud service models and deployment architectures in accessible Sinhala/English delivery.',
    thumbnailAsset: 'https://i.ytimg.com/vi/3RxkYMCh8pI/maxresdefault.jpg',
    fallbackThumbnailAsset: 'https://i.ytimg.com/vi/3RxkYMCh8pI/hqdefault.jpg',
    youtubeVideoId: '3RxkYMCh8pI',
    youtubeUrl: 'https://www.youtube.com/watch?v=3RxkYMCh8pI',
  },
  {
    id: 'vid-05',
    tag: 'DATABASE SYSTEMS',
    title: 'Database Systems (IT-3020) Mid Exam | ORDB Concepts, Nested Tables, VARRAY & Indexing Explained',
    format: 'Exam Revision Walkthrough',
    publishedDate: 'Mar 2026',
    objective:
      'Targeted mid-exam breakdown covering Object-Relational Database concepts, VARRAY, Nested Tables, and indexing.',
    thumbnailAsset: 'https://i.ytimg.com/vi/TMEzkwOIk88/maxresdefault.jpg',
    fallbackThumbnailAsset: 'https://i.ytimg.com/vi/TMEzkwOIk88/hqdefault.jpg',
    youtubeVideoId: 'TMEzkwOIk88',
    youtubeUrl: 'https://www.youtube.com/watch?v=TMEzkwOIk88',
  },
  {
    id: 'vid-06',
    tag: 'NETWORK DESIGN',
    title: 'SNMP MOST IMPORTANT PARTS (Exam points)',
    format: 'Focused Exam Guide',
    publishedDate: 'Mar 2026',
    objective:
      'Distills high-yield SNMP network management concepts into concise, easy-to-revise exam points.',
    thumbnailAsset: 'https://i.ytimg.com/vi/HK1Ln1kyxlQ/maxresdefault.jpg',
    fallbackThumbnailAsset: 'https://i.ytimg.com/vi/HK1Ln1kyxlQ/hqdefault.jpg',
    youtubeVideoId: 'HK1Ln1kyxlQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=HK1Ln1kyxlQ',
  },
];

export const PRODUCTION_PIPELINE: ProductionStage[] = [
  {
    step: '01',
    title: 'Content Planning & Topic Research',
    detail: 'Identify high-need undergraduate topics, outline teaching scripts, and structure hook-to-summary flow.',
    tool: 'Content Strategy',
  },
  {
    step: '02',
    title: 'Recording & Visual Packaging',
    detail: 'Record clean audio/screen sessions, edit pacing in CapCut, and design clickable thumbnails in Canva & Figma.',
    tool: 'CapCut · Canva · Figma',
  },
  {
    step: '03',
    title: 'Publishing & API Integration',
    detail: 'Publish on YouTube with structured titles/descriptions and sync lessons onto the KuppiLab web platform.',
    tool: 'YouTube · YouTube API',
  },
  {
    step: '04',
    title: 'Studio Analytics & Iteration',
    detail: 'Review YouTube Studio retention graphs and audience feedback to refine future lesson length and clarity.',
    tool: 'YouTube Studio Analytics',
  },
];

export const CREATIVE_ASSET_SLOTS = [
  {
    id: 'slot-planning',
    title: 'Content Planning & Calendar Board',
    assetPath: '/assets/creative/content-plan.png',
    caption: 'Drop an actual screenshot of your KuppiLab episode planner or content roadmap.',
  },
  {
    id: 'slot-analytics',
    title: 'YouTube Studio Audience Analytics',
    assetPath: '/assets/creative/studio-analytics.png',
    caption: 'Drop an actual YouTube Studio Analytics screenshot (zero fabricated metrics used).',
  },
  {
    id: 'slot-platform',
    title: 'KuppiLab Educational Platform UI',
    assetPath: '/assets/projects/kuppilab/desktop.png',
    caption: 'Drop your live KuppiLab website screenshot showing YouTube API video integration.',
  },
];
