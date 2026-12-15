import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Compass, Sparkles, Video } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { HeroSection } from '../components/sections/HeroSection';
import { PROFILE } from '../data/profile';

interface HomePageProps {
  onDownloadCv: () => void;
}

const PILLAR_CARDS = [
  {
    code: '01',
    title: 'Web Development & Management',
    description:
      'Production websites built and maintained end-to-end — from React & PHP interfaces to cPanel hosting and Git workflows.',
    to: '/projects',
    cta: 'Explore Case Studies',
    icon: Code2,
  },
  {
    code: '02',
    title: 'Content Creation & Engagement',
    description:
      'Founder of KuppiLab — planning, recording, publishing, and optimizing educational video content using YouTube Studio Analytics.',
    to: '/creative-work',
    cta: 'View Creative Work',
    icon: Video,
  },
  {
    code: '03',
    title: 'Creative Thinking & Strategy',
    description:
      'Concept campaign design, weekly social calendars, and structured milestone coordination across academic and digital projects.',
    to: '/expertise',
    cta: 'See Expertise & Tools',
    icon: Compass,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onDownloadCv }) => {
  return (
    <PageWrapper isHome>
      <HeroSection onDownloadCv={onDownloadCv} />

      {/* Overview & Page Directory Strip */}
      <section
        id="overview"
        className="border-t border-white/10 bg-[#121212] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#C5A46D]">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em]">
                  Three Core Pillars
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {PROFILE.brandStatement[0]}{' '}
                <span className="gold-gradient-text">{PROFILE.brandStatement[1]}</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {PROFILE.supportingStatement}
              </p>
            </div>

            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#C5A46D]/50 bg-[#090909] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2C99C] hover:bg-[#C5A46D] hover:text-[#090909] transition-colors"
            >
              Read My Story
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PILLAR_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.code}
                  whileHover={{ y: -4 }}
                  className="gsap-reveal-card gold-glow-hover flex flex-col justify-between rounded-2xl border border-white/10 bg-[#181818] p-6 sm:p-7 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold text-[#C5A46D]">
                        {card.code}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C5A46D]/30 bg-[#121212] text-[#C5A46D]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    to={card.to}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2C99C] hover:text-white transition-colors"
                  >
                    <span>{card.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A46D]" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
