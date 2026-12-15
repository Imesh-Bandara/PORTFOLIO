import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CarFront,
  ChevronRight,
  Clapperboard,
  Play,
  Share2,
  Sparkles,
} from 'lucide-react';
import { InstagramIcon, YouTubeIcon } from '../ui/BrandIcons';
import {
  AUTOMOTIVE_CAMPAIGN,
  CAMPAIGN_PILLARS,
  CONCEPT_DISCLAIMER,
  SOCIAL_MOCKUPS,
  WEEKLY_CONTENT_CALENDAR,
} from '../../data/automotive';
import { SectionHeading } from '../ui/SectionHeading';

export const AutomotiveConceptSection: React.FC = () => {
  const [selectedMockupId, setSelectedMockupId] = useState<string>(SOCIAL_MOCKUPS[0].id);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);

  const activeMockup =
    SOCIAL_MOCKUPS.find((m) => m.id === selectedMockupId) ?? SOCIAL_MOCKUPS[0];
  const activeDay = WEEKLY_CONTENT_CALENDAR[selectedDayIdx];

  return (
    <section
      id="automotive-concept"
      className="relative border-t border-white/10 bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Independent Conceptual Disclaimer Banner */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-[#C5A46D]/45 bg-[#090909] px-5 py-4">
          <div className="flex items-center gap-2.5 text-[#E2C99C] shrink-0">
            <AlertCircle className="h-4 w-4 text-[#C5A46D]" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em]">
              {CONCEPT_DISCLAIMER}
            </span>
          </div>
          <span className="hidden sm:inline text-white/20">|</span>
          <p className="text-xs text-[#A1A1AA] leading-relaxed">
            {AUTOMOTIVE_CAMPAIGN.disclaimerBanner}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="05 / Creative Direction & Brand Thinking"
            title={AUTOMOTIVE_CAMPAIGN.sectionTitle}
            subtitle={AUTOMOTIVE_CAMPAIGN.intro}
          />
          <div className="shrink-0 rounded-2xl border border-[#C5A46D]/35 bg-[#090909] px-6 py-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#A1A1AA]">
              Sample Campaign Theme
            </p>
            <p className="mt-1 font-display text-lg sm:text-xl font-extrabold gold-gradient-text">
              &ldquo;{AUTOMOTIVE_CAMPAIGN.campaignTitle}&rdquo;
            </p>
          </div>
        </div>

        {/* 6 Sample Content Pillars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAMPAIGN_PILLARS.map((pillar) => (
            <motion.article
              key={pillar.id}
              whileHover={{ y: -4 }}
              className="gsap-reveal-card gold-glow-hover group overflow-hidden rounded-2xl border border-white/10 bg-[#181818] transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#090909]">
                <img
                  src={pillar.image}
                  alt={`${pillar.title} concept`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/35 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#090909]/85 backdrop-blur-sm border border-[#C5A46D]/45 px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#E2C99C]">
                    {CONCEPT_DISCLAIMER}
                  </span>
                  <span className="font-mono-tech text-xs font-bold text-[#C5A46D]">
                    {pillar.number}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E2C99C]">
                    {pillar.format}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {pillar.description}
                </p>
                <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-white/80">
                  <span className="text-[#C5A46D] font-medium">Art Direction:</span>{' '}
                  {pillar.visualDirection}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive Social Media Mockups Studio */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-[#090909] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C5A46D]">
                <CarFront className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em]">
                  Multi-Platform Creative Mockups
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                CAMPAIGN VISUAL FORMATS
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select social mockup">
              {SOCIAL_MOCKUPS.map((mockup) => (
                <button
                  key={mockup.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedMockupId === mockup.id}
                  onClick={() => setSelectedMockupId(mockup.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                    selectedMockupId === mockup.id
                      ? 'bg-[#C5A46D] text-[#090909] font-semibold'
                      : 'border border-white/12 bg-[#121212] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {mockup.platform}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMockup.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              {/* Mockup Canvas */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#C5A46D]/35 bg-[#121212] shadow-2xl">
                  {/* Mockup Social Header */}
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C5A46D] bg-[#090909] font-display text-[10px] font-bold text-[#E2C99C]">
                        CB
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Care Beyond The Drive</p>
                        <p className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#C5A46D]">
                          {activeMockup.platform}
                        </p>
                      </div>
                    </div>
                    <span className="rounded bg-[#C5A46D]/15 px-2 py-0.5 font-mono-tech text-[9px] text-[#E2C99C]">
                      CONCEPT
                    </span>
                  </div>

                  {/* Artwork Frame */}
                  <div className={`relative overflow-hidden bg-[#090909] ${activeMockup.aspectClass}`}>
                    <img
                      src={activeMockup.image}
                      alt={activeMockup.headline}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/45 to-black/35" />

                    {/* Mandatory Concept Stamp */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="rounded border border-[#C5A46D]/60 bg-black/80 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-[0.15em] text-[#E2C99C]">
                        {CONCEPT_DISCLAIMER}
                      </span>
                    </div>

                    {/* Play Icon Overlay for Video Formats */}
                    {(activeMockup.id === 'ig-reel' ||
                      activeMockup.id === 'tiktok-concept' ||
                      activeMockup.id === 'yt-thumb') && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2C99C]/70 bg-black/65 text-[#E2C99C]">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Editorial Graphic Typography */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="h-0.5 w-10 bg-[#C5A46D] mb-2.5" />
                      <p className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white leading-tight">
                        {activeMockup.headline}
                      </p>
                      <p className="mt-1.5 text-xs text-white/80 leading-snug">
                        {activeMockup.subcopy}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#C5A46D] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#090909]">
                        {activeMockup.cta}
                        <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  {/* Mockup Footer Caption */}
                  <div className="border-t border-white/10 px-4 py-3">
                    <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                      {activeMockup.captionPreview}
                    </p>
                  </div>
                </div>
              </div>

              {/* Format Strategy Breakdown */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/35 bg-[#121212] px-3.5 py-1 text-[11px] font-mono-tech text-[#E2C99C]">
                  {activeMockup.id === 'yt-thumb' ? (
                    <YouTubeIcon className="h-3.5 w-3.5 text-[#C5A46D]" />
                  ) : activeMockup.id === 'tiktok-concept' ? (
                    <Clapperboard className="h-3.5 w-3.5 text-[#C5A46D]" />
                  ) : activeMockup.id === 'fb-promo' ? (
                    <Share2 className="h-3.5 w-3.5 text-[#C5A46D]" />
                  ) : (
                    <InstagramIcon className="h-3.5 w-3.5 text-[#C5A46D]" />
                  )}
                  <span>{activeMockup.formatLabel}</span>
                </div>

                <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {activeMockup.platform} Concept
                </h4>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {activeMockup.captionPreview}
                </p>

                <div className="rounded-xl border border-white/10 bg-[#121212] p-5 space-y-3">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
                    Design &amp; Brand Rules Applied
                  </p>
                  <ul className="space-y-2 text-xs text-[#A1A1AA]">
                    <li className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" />
                      Luxury black, white &amp; selective metallic gold hierarchy
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" />
                      Zero fabricated customer quotes, zero official company logos
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" />
                      Explicitly stamped: {CONCEPT_DISCLAIMER}
                    </li>
                  </ul>
                </div>

                {/* All 5 Mockup Quick-Thumbnails */}
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {SOCIAL_MOCKUPS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMockupId(m.id)}
                      className={`rounded-lg border p-2 text-left transition-all cursor-pointer ${
                        m.id === activeMockup.id
                          ? 'border-[#C5A46D] bg-[#181818]'
                          : 'border-white/10 bg-[#121212] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <p className="font-mono-tech text-[9px] uppercase text-[#C5A46D] truncate">
                        {m.platform}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Weekly Content Calendar */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#090909] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C5A46D]">
                <Calendar className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em]">
                  Interactive 7-Day Publishing Cadence
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                SAMPLE WEEKLY AUTOMOTIVE CONTENT CALENDAR
              </h3>
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E2C99C]">
              {CONCEPT_DISCLAIMER}
            </span>
          </div>

          {/* Day Selector Strip */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {WEEKLY_CONTENT_CALENDAR.map((day, idx) => {
              const active = idx === selectedDayIdx;
              return (
                <button
                  key={day.day}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#C5A46D] bg-[#C5A46D]/12 shadow-[0_10px_28px_-14px_rgba(197,164,109,0.5)]'
                      : 'border-white/10 bg-[#121212] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-tech text-[11px] font-bold ${
                        active ? 'text-[#E2C99C]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {day.shortDay}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? 'bg-[#C5A46D]' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <p className="mt-2 text-xs font-semibold text-white line-clamp-2">
                    {day.format}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Day Briefing Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay.day}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 rounded-2xl border border-[#C5A46D]/30 bg-[#121212] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C5A46D]">
                    {activeDay.day} · {activeDay.pillar}
                  </span>
                  <h4 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    {activeDay.title}
                  </h4>
                </div>
                <span className="rounded-full border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-3.5 py-1 font-mono-tech text-[11px] text-[#E2C99C]">
                  {activeDay.format}
                </span>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-3">
                <div className="rounded-xl bg-[#181818] p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    Creative Hook
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-white leading-relaxed">
                    {activeDay.hook}
                  </p>
                </div>
                <div className="rounded-xl bg-[#181818] p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    Marketing Objective
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {activeDay.objective}
                  </p>
                </div>
                <div className="rounded-xl bg-[#181818] p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    Planned Deliverable
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {activeDay.deliverable}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
