import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION, PROFILE } from '../../data/profile';
import { FEATURED_PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES } from '../../data/skills';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  hasCustomPdf: boolean;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose, hasCustomPdf }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae Preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#C5A46D]/30 bg-[#121212] p-6 sm:p-8 text-white shadow-2xl"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#C5A46D]">
                  Curriculum Vitae · {PROFILE.portfolioYear}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{PROFILE.title}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="rounded-full border border-white/15 p-2 text-[#A1A1AA] hover:border-[#C5A46D] hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!hasCustomPdf && (
              <div className="mt-5 rounded-xl border border-[#C5A46D]/30 bg-[#C5A46D]/10 px-4 py-3 text-xs sm:text-sm text-[#E2C99C]">
                <span className="font-semibold">CV PDF Placeholder Active:</span> Place your
                finalized PDF at{' '}
                <code className="rounded bg-black/50 px-1.5 py-0.5 font-mono-tech text-[11px]">
                  public{PROFILE.cvAsset}
                </code>{' '}
                to enable instant one-click PDF download. Meanwhile, you can review or print this
                structured resume summary.
              </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-3 text-xs text-[#A1A1AA]">
              <div className="flex items-center gap-2 rounded-lg bg-[#181818] px-3 py-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#C5A46D]" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-[#181818] px-3 py-2.5">
                <Phone className="h-3.5 w-3.5 text-[#C5A46D]" />
                <span>{PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-[#181818] px-3 py-2.5">
                <Mail className="h-3.5 w-3.5 text-[#C5A46D]" />
                <span className="truncate">{PROFILE.email}</span>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                  Profile Summary
                </h4>
                <p className="mt-2 text-[#A1A1AA] leading-relaxed">
                  {ABOUT_CONTENT.paragraphs.slice(0, 3).join(' ')}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                  Education
                </h4>
                <div className="mt-2 rounded-xl border border-white/10 bg-[#181818] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-white">{EDUCATION.degree}</p>
                    <span className="font-mono-tech text-xs text-[#C5A46D]">{EDUCATION.period}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{EDUCATION.institution}</p>
                  <p className="mt-2 text-xs text-[#A1A1AA]">
                    Coursework: {EDUCATION.coursework.join(' · ')}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                  Key Projects
                </h4>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {FEATURED_PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-xl border border-white/10 bg-[#181818] p-3.5"
                    >
                      <p className="font-mono-tech text-[10px] text-[#C5A46D]">
                        PROJECT {project.number}
                      </p>
                      <p className="mt-1 font-semibold text-white text-xs">{project.title}</p>
                      <p className="mt-1 text-[11px] text-[#A1A1AA]">{project.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                  Core Competencies
                </h4>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div
                      key={cat.code}
                      className="rounded-xl border border-white/10 bg-[#181818] p-3.5"
                    >
                      <p className="text-xs font-semibold text-white">
                        {cat.code}. {cat.title}
                      </p>
                      <p className="mt-1.5 text-[11px] text-[#A1A1AA] leading-relaxed">
                        {cat.skills.map((s) => s.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white hover:border-[#C5A46D] transition-colors"
              >
                <Printer className="h-3.5 w-3.5 text-[#C5A46D]" />
                Print Summary
              </button>
              {hasCustomPdf ? (
                <a
                  href={PROFILE.cvAsset}
                  download="Imesh-Harshana-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] px-5 py-2 text-xs font-semibold text-[#090909] hover:bg-[#E2C99C] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Official PDF
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-4 py-2 text-xs text-[#E2C99C]">
                  <FileText className="h-3.5 w-3.5" />
                  Ready for Imesh-Harshana-CV.pdf
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
