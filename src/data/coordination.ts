export interface CoordinationPillar {
  code: string;
  title: string;
  description: string;
  artifact: string;
}

export const COORDINATION_DATA = {
  headline: 'TURNING IDEAS INTO EXECUTION.',
  subheadline:
    'Coordinating deliverables, requirements, and team milestones through the Smart Tour Management System (AIR B & C) academic project.',
  collaborativeNote:
    'Interested in building collaborative workflows and helping creative teams work towards shared goals.',
  pillars: [
    {
      code: '01',
      title: 'Task Planning',
      description:
        'Broke complex tour booking and fleet dispatch features into clear, assignable modules so every team member knew their ownership scope.',
      artifact: 'Modular Sprint & Task Breakdown',
    },
    {
      code: '02',
      title: 'Requirement Gathering',
      description:
        'Translated operational scenarios—trip scheduling, vehicle availability, and customer reservations—into structured functional specifications.',
      artifact: 'System Specification & Entity Mapping',
    },
    {
      code: '03',
      title: 'Team Communication',
      description:
        'Facilitated regular academic check-ins to align frontend, backend, and database schemas and resolve integration blockers early.',
      artifact: 'Cross-Module Sync & Alignment',
    },
    {
      code: '04',
      title: 'Project Milestones',
      description:
        'Tracked design reviews, prototype builds, and testing checkpoints against university submission schedules.',
      artifact: 'Phased Milestone Schedule',
    },
    {
      code: '05',
      title: 'Problem-Solving',
      description:
        'Resolved overlapping booking states and route coordination edge cases through clear schema constraints and UI validation.',
      artifact: 'Booking Conflict & Logic Resolution',
    },
    {
      code: '06',
      title: 'Workflow Coordination',
      description:
        'Connected design expectations, code integration, and documentation reviews into one cohesive delivery rhythm.',
      artifact: 'End-to-End Academic Delivery Flow',
    },
  ] as CoordinationPillar[],
};
