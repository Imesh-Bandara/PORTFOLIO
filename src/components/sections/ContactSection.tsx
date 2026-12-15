import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from '../ui/BrandIcons';
import { PROFILE, SOCIAL_LINKS } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

interface ContactSectionProps {
  onDownloadCv: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onDownloadCv }) => {
  const linkedin = SOCIAL_LINKS.find((s) => s.id === 'linkedin');
  const github = SOCIAL_LINKS.find((s) => s.id === 'github');
  const youtube = SOCIAL_LINKS.find((s) => s.id === 'youtube');

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-[#C5A46D]/30 bg-[#090909] p-7 sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="07 / Get in Touch"
                title="LET'S BUILD SOMETHING MEANINGFUL."
                subtitle="Have an idea, a project or an opportunity? Let's connect."
              />

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#090909] hover:bg-[#E2C99C] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </motion.a>

                <a
                  href={linkedin?.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-5 py-3 text-xs font-semibold text-white hover:border-[#C5A46D] hover:text-[#E2C99C] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#C5A46D]" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={github?.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-5 py-3 text-xs font-semibold text-white hover:border-[#C5A46D] hover:text-[#E2C99C] transition-colors"
                >
                  <GitHubIcon className="h-4 w-4 text-[#C5A46D]" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={youtube?.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-5 py-3 text-xs font-semibold text-white hover:border-[#C5A46D] hover:text-[#E2C99C] transition-colors"
                >
                  <YouTubeIcon className="h-4 w-4 text-[#C5A46D]" />
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/50 bg-[#181818] px-5 py-3 text-xs font-semibold text-[#E2C99C] hover:bg-[#C5A46D] hover:text-[#090909] transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </button>
              </div>
            </div>

            {/* Direct Contact Details Card */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121212] px-5 py-4">
                <User className="h-4 w-4 shrink-0 text-[#C5A46D]" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Name
                  </p>
                  <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121212] px-5 py-4">
                <MapPin className="h-4 w-4 shrink-0 text-[#C5A46D]" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                </div>
              </div>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121212] px-5 py-4 hover:border-[#C5A46D]/50 transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-white">{PROFILE.phone}</p>
                </div>
              </a>

              <a
                href={PROFILE.emailHref}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121212] px-5 py-4 hover:border-[#C5A46D]/50 transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C5A46D]" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-white">{PROFILE.email}</p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#121212] px-4 py-3">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    {linkedin?.handle}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#121212] px-4 py-3">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    {github?.handle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
