import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, GitMerge, GraduationCap, Users } from 'lucide-react';
import { COORDINATION_DATA } from '../../data/coordination';
import { EDUCATION } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

interface CoordinationAndEducationProps {
  mode?: 'all' | 'coordination' | 'education';
}

export const CoordinationAndEducationSection: React.FC<CoordinationAndEducationProps> = ({
  mode = 'all',
}) => {
  const showCoordination = mode === 'all' || mode === 'coordination';
  const showEducation = mode === 'all' || mode === 'education';

  return (
    <section
      id="execution"
      className="relative border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Team Coordination & Execution */}
        {showCoordination && (
          <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="06 / Coordination & Delivery"
              title={COORDINATION_DATA.headline}
              subtitle={COORDINATION_DATA.subheadline}
            />

            <div className="mt-8 rounded-2xl border border-[#C5A46D]/30 bg-[#121212] p-6">
              <div className="flex items-center gap-2.5 text-[#E2C99C]">
                <Users className="h-4 w-4 text-[#C5A46D]" />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                  Collaborative Mindset
                </span>
              </div>
              <p className="mt-3 font-serif-editorial italic text-xl text-white leading-relaxed">
                &ldquo;{COORDINATION_DATA.collaborativeNote}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#A1A1AA]">
                <GitMerge className="h-3.5 w-3.5 text-[#C5A46D]" />
                <span>Grounded in Smart Tour Management System (AIR B &amp; C) academic delivery</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {COORDINATION_DATA.pillars.map((pillar) => (
              <motion.div
                key={pillar.code}
                whileHover={{ y: -3 }}
                className="gsap-reveal-card gold-glow-hover rounded-2xl border border-white/10 bg-[#121212] p-5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-[#C5A46D]">
                    {pillar.code}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#181818] px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    {pillar.artifact}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
        )}

        {/* Education Foundation */}
        {showEducation && (
        <div
          className={`${
            showCoordination ? 'mt-20' : ''
          } rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-10`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[#C5A46D]">
                <GraduationCap className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em]">
                  Academic Foundation
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-base font-medium text-[#E2C99C]">
                {EDUCATION.institution}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
                <span className="rounded-full border border-[#C5A46D]/35 bg-[#181818] px-3 py-1 font-mono-tech text-[#C5A46D]">
                  {EDUCATION.period}
                </span>
                <span>{EDUCATION.location}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A1A1AA] mb-4">
                <BookOpen className="h-3.5 w-3.5 text-[#C5A46D]" />
                Relevant Coursework
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {EDUCATION.coursework.map((course) => (
                  <div
                    key={course}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181818] px-4 py-3 text-xs font-medium text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
