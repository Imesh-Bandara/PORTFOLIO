import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  Code2,
  Database,
  Film,
  Info,
  Megaphone,
  Palette,
  Server,
  Sparkles,
  Video,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, TOOL_GROUPS } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  A: <Code2 className="h-5 w-5 text-[#C5A46D]" />,
  B: <Server className="h-5 w-5 text-[#C5A46D]" />,
  C: <Video className="h-5 w-5 text-[#C5A46D]" />,
  D: <Megaphone className="h-5 w-5 text-[#C5A46D]" />,
};

const TOOL_ICONS: Record<string, React.ReactNode> = {
  development: <Code2 className="h-4 w-4" />,
  design: <Palette className="h-4 w-4" />,
  video: <Film className="h-4 w-4" />,
  hosting: <Wrench className="h-4 w-4" />,
  database: <Database className="h-4 w-4" />,
  analytics: <BarChart3 className="h-4 w-4" />,
};

export const ExpertiseSection: React.FC = () => {
  const [activeToolTab, setActiveToolTab] = useState<string>('all');

  const visibleToolGroups =
    activeToolTab === 'all'
      ? TOOL_GROUPS
      : TOOL_GROUPS.filter((g) => g.id === activeToolTab);

  return (
    <section
      id="expertise"
      className="relative border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="02 / Capabilities & Stack"
            title="CORE EXPERTISE."
            subtitle="Structured across engineering, live site operations, educational media production, and digital marketing foundations."
          />

          {/* Transparency Legend: Practical vs Basic/Foundational */}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-white">
              <span className="h-2 w-2 rounded-full bg-[#C5A46D]" />
              Practical Experience
            </span>
            <span className="text-white/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
              <span className="h-2 w-2 rounded-full border border-[#E2C99C]" />
              Basic / Foundational Knowledge
            </span>
          </div>
        </div>

        {/* 4 Skill Categories Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <motion.article
              key={category.code}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="gsap-reveal-card gold-glow-hover flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-[#C5A46D]">
                      {category.code}. {category.subtitle}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C5A46D]/30 bg-[#181818]">
                    {CATEGORY_ICONS[category.code]}
                  </div>
                </div>

                <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                  {category.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isFoundational = skill.level === 'foundational';
                    return (
                      <span
                        key={skill.name}
                        title={skill.context}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                          isFoundational
                            ? 'border border-dashed border-[#C5A46D]/50 bg-[#181818] text-[#E2C99C]'
                            : 'border border-white/12 bg-[#181818] text-white hover:border-[#C5A46D]/45'
                        }`}
                      >
                        {isFoundational ? (
                          <Info className="h-3 w-3 text-[#C5A46D]" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3 text-[#C5A46D]" />
                        )}
                        <span>{skill.name}</span>
                        {isFoundational && (
                          <span className="ml-0.5 font-mono-tech text-[9px] uppercase tracking-wider text-[#C5A46D]">
                            Basic
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>

              {category.code === 'D' && (
                <div className="mt-6 rounded-xl border border-[#C5A46D]/20 bg-[#181818]/90 px-4 py-3 text-xs text-[#A1A1AA] leading-relaxed">
                  <span className="font-semibold text-[#E2C99C]">Scope Transparency:</span>{' '}
                  Hands-on experience in content planning, organic audience growth, and performance
                  review. Facebook Ads and SEO are held at foundational/conceptual knowledge level
                  — ready to deepen in a collaborative marketing team.
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Interactive Visual Tool Showcase */}
        <div className="mt-20 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-white/10 pb-7">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C5A46D]">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.25em]">
                  Interactive Tool Ecosystem
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                TOOLS &amp; TECHNOLOGIES
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter tools by discipline"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeToolTab === 'all'}
                onClick={() => setActiveToolTab('all')}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  activeToolTab === 'all'
                    ? 'bg-[#C5A46D] text-[#090909] font-semibold'
                    : 'border border-white/12 bg-[#181818] text-[#A1A1AA] hover:text-white'
                }`}
              >
                All Tools
              </button>
              {TOOL_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={activeToolTab === group.id}
                  onClick={() => setActiveToolTab(group.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                    activeToolTab === group.id
                      ? 'bg-[#C5A46D] text-[#090909] font-semibold'
                      : 'border border-white/12 bg-[#181818] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {TOOL_ICONS[group.id]}
                  <span>{group.category}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeToolTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleToolGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-white/10 bg-[#181818] p-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        {group.category}
                      </p>
                      <p className="text-[11px] text-[#A1A1AA]">{group.tagline}</p>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C5A46D]/30 bg-[#121212] text-[#C5A46D]">
                      {TOOL_ICONS[group.id]}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="group flex items-start justify-between gap-3 rounded-lg bg-[#121212]/80 px-3 py-2.5 transition-colors hover:bg-[#090909]"
                      >
                        <div>
                          <p className="text-xs font-semibold text-white group-hover:text-[#E2C99C] transition-colors">
                            {tool.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#A1A1AA]">{tool.role}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
