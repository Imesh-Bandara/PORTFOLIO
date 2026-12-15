import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';
import {
  ADDITIONAL_WEB_APPS,
  FEATURED_PROJECTS,
  type ProjectCaseStudy,
} from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';

const DevicePreview: React.FC<{
  project: ProjectCaseStudy;
  mode: 'desktop' | 'mobile';
}> = ({ project, mode }) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src =
    mode === 'desktop'
      ? project.assets.desktopScreenshot
      : project.assets.mobileScreenshot || project.assets.desktopScreenshot;
  const imgFailed = failedSrc === src;

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#090909]">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#121212] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#C5A46D]/60" />
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
          {mode === 'desktop' ? 'Desktop Viewport' : 'Mobile Viewport'}
        </span>
      </div>

      <div
        className={`relative flex items-center justify-center p-4 ${
          mode === 'mobile' ? 'min-h-[300px]' : 'min-h-[270px]'
        }`}
      >
        {!imgFailed ? (
          project.isLogoCard ? (
            <div
              className={`relative flex flex-col items-center justify-between overflow-hidden rounded-xl border border-[#C5A46D]/30 bg-white p-4 shadow-lg ${
                mode === 'mobile' ? 'h-64 w-44' : 'h-64 w-full'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="rounded-full bg-[#090909] px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#E2C99C]">
                  {project.status}
                </span>
                <span className="font-mono-tech text-[9px] font-semibold uppercase tracking-[0.16em] text-[#090909]/60">
                  Brand &amp; Platform
                </span>
              </div>
              <img
                src={src}
                alt={`${project.title} ${mode} visual`}
                onError={() => setFailedSrc(src)}
                className={`object-contain transition-transform duration-500 hover:scale-[1.03] ${
                  mode === 'mobile' ? 'h-40 w-36' : 'h-44 w-auto max-w-[260px]'
                }`}
              />
              <div className="w-full rounded-lg bg-[#090909] px-3 py-1.5 text-center font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#E2C99C]">
                Educational Platform · YouTube API
              </div>
            </div>
          ) : (
            <div
              className={`relative overflow-hidden rounded-xl border border-white/12 bg-[#121212] shadow-lg ${
                mode === 'mobile' ? 'h-64 w-44' : 'h-64 w-full'
              }`}
            >
              <img
                src={src}
                alt={`${project.title} ${mode} view`}
                onError={() => setFailedSrc(src)}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/25" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#090909]/80 backdrop-blur-md px-3 py-2">
                <span className="font-display text-xs font-bold text-white truncate">
                  {project.title}
                </span>
                <span className="shrink-0 font-mono-tech text-[9px] uppercase tracking-[0.15em] text-[#C5A46D]">
                  {project.number}
                </span>
              </div>
            </div>
          )
        ) : (
          <div
            className={`flex flex-col justify-between rounded-lg border border-dashed border-[#C5A46D]/35 bg-gradient-to-br from-[#181818] to-[#0d0d0d] p-5 ${
              mode === 'mobile' ? 'h-64 w-44 text-center' : 'h-60 w-full'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                {project.number} · {mode.toUpperCase()}
              </span>
              <span className="rounded-full border border-white/10 bg-black/50 px-2 py-0.5 font-mono-tech text-[9px] text-[#A1A1AA]">
                ASSET SLOT
              </span>
            </div>

            <div className="my-auto">
              <p className="font-display text-sm sm:text-base font-bold text-white">
                {project.title}
              </p>
              <p className="mt-1.5 text-[11px] text-[#A1A1AA] leading-relaxed">
                Place actual {mode} screenshot at:
              </p>
              <code className="mt-1.5 inline-block break-all rounded bg-black/70 px-2 py-1 font-mono-tech text-[10px] text-[#E2C99C]">
                public{src}
              </code>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-white/5 px-2 py-0.5 font-mono-tech text-[9px] text-[#A1A1AA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [deviceModes, setDeviceModes] = useState<Record<string, 'desktop' | 'mobile'>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const getMode = (id: string) => deviceModes[id] ?? 'desktop';

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 / Selected Case Studies"
          title="FEATURED PROJECTS."
          subtitle="Production platforms and led academic systems demonstrating full-stack execution, live website operations, and structured team coordination."
        />

        {/* Featured 3 Case Studies */}
        <div className="mt-14 space-y-10">
          {FEATURED_PROJECTS.map((project, index) => {
            const currentMode = getMode(project.id);
            const reverseOrder = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                whileHover={{ y: -2 }}
                className="gsap-reveal-card gold-glow-hover rounded-2xl border border-white/10 bg-[#181818] p-6 sm:p-8 lg:p-10 transition-all"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Mockup / Screenshot Preview Column */}
                  <div className={`lg:col-span-6 ${reverseOrder ? 'lg:order-2' : ''}`}>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C5A46D]">
                        Project {project.number} Preview
                      </span>
                      <div className="inline-flex rounded-full border border-white/10 bg-[#121212] p-1">
                        <button
                          type="button"
                          onClick={() =>
                            setDeviceModes((prev) => ({ ...prev, [project.id]: 'desktop' }))
                          }
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] transition-colors cursor-pointer ${
                            currentMode === 'desktop'
                              ? 'bg-[#C5A46D] text-[#090909] font-semibold'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          <Monitor className="h-3 w-3" />
                          Desktop
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeviceModes((prev) => ({ ...prev, [project.id]: 'mobile' }))
                          }
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] transition-colors cursor-pointer ${
                            currentMode === 'mobile'
                              ? 'bg-[#C5A46D] text-[#090909] font-semibold'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          <Smartphone className="h-3 w-3" />
                          Mobile
                        </button>
                      </div>
                    </div>

                    <DevicePreview project={project} mode={currentMode} />
                  </div>

                  {/* Narrative & Details Column */}
                  <div className={`lg:col-span-6 ${reverseOrder ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E2C99C]">
                        {project.status}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#C5A46D]">{project.role}</p>

                    <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Responsibilities Preview */}
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {project.responsibilities.slice(0, 6).map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 text-xs text-white/90"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-[#121212] px-3 py-1 font-mono-tech text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] transition-colors hover:bg-[#E2C99C] cursor-pointer"
                      >
                        View Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.links.liveUrl && (
                        <a
                          href={project.links.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121212] px-4 py-2.5 text-xs font-medium text-white hover:border-[#C5A46D] hover:text-[#E2C99C] transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[#C5A46D]" />
                          {project.links.liveIsPlaceholder ? 'Live Site URL (Update)' : 'Visit Live Site'}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 10+ Web Applications Section */}
        <div className="mt-20 rounded-2xl border border-white/10 bg-[#090909] p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-white/10 pb-7">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C5A46D]">
                <FolderGit2 className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em]">
                  Broader Engineering Breadth
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                10+ WEB APPLICATIONS BUILT ACROSS ACADEMIC &amp; FREELANCE WORK
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA] leading-relaxed">
                Representative architectures from 10+ web applications developed during university
                coursework and freelance practice. Client names are intentionally omitted, and not
                all academic/practice builds are commercially deployed.
              </p>
            </div>

            <a
              href="https://github.com/Imesh-Bandara"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#C5A46D]/45 bg-[#121212] px-5 py-2.5 text-xs font-semibold text-[#E2C99C] hover:bg-[#181818] transition-colors"
            >
              <GitHubIcon className="h-4 w-4 text-[#C5A46D]" />
              View GitHub Repositories
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_WEB_APPS.map((app) => (
              <div
                key={app.id}
                className="gsap-reveal-card gold-glow-hover rounded-xl border border-white/10 bg-[#121212] p-5 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C5A46D]">
                    {app.context}
                  </span>
                  <Code2 className="h-4 w-4 text-[#A1A1AA]" />
                </div>
                <h4 className="mt-2.5 font-display text-base font-bold text-white">
                  {app.title}
                </h4>
                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">{app.summary}</p>
                <p className="mt-3 text-[11px] text-white/75">
                  <span className="text-[#C5A46D]">Focus:</span> {app.focus}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {app.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#181818] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Case Study`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C5A46D]/35 bg-[#121212] p-6 sm:p-8 text-white"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    Case Study {selectedProject.number} · {selectedProject.status}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">{selectedProject.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="rounded-full border border-white/15 p-2 text-[#A1A1AA] hover:border-[#C5A46D] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                  {selectedProject.highlights.map((hl) => (
                    <div
                      key={hl.label}
                      className="rounded-xl border border-white/10 bg-[#181818] p-4"
                    >
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                        {hl.label}
                      </p>
                      <p className="mt-1.5 text-xs text-white leading-relaxed">{hl.detail}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                    Full Responsibilities
                  </h4>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {selectedProject.responsibilities.map((resp) => (
                      <div
                        key={resp}
                        className="flex items-center gap-2.5 rounded-lg bg-[#181818] px-3.5 py-2.5 text-xs text-white"
                      >
                        <Check className="h-3.5 w-3.5 text-[#C5A46D]" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                    Project Media &amp; Screenshot Slots
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {selectedProject.assets.secondaryVisuals.map((asset) => (
                      <div
                        key={asset.path}
                        className="rounded-xl border border-dashed border-white/15 bg-[#181818] p-4"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-white">
                          <Layers className="h-3.5 w-3.5 text-[#C5A46D]" />
                          {asset.label}
                        </div>
                        <p className="mt-1 text-[11px] text-[#A1A1AA]">{asset.note}</p>
                        <code className="mt-2 inline-block rounded bg-black/60 px-2 py-0.5 font-mono-tech text-[10px] text-[#E2C99C]">
                          public{asset.path}
                        </code>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
