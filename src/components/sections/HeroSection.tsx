import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Download,
  Mail,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from '../ui/BrandIcons';
import { PROFILE, SOCIAL_LINKS } from '../../data/profile';

interface HeroSectionProps {
  onDownloadCv: () => void;
}

const SocialIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'linkedin':
      return <LinkedInIcon className="h-4 w-4" />;
    case 'github':
      return <GitHubIcon className="h-4 w-4" />;
    case 'youtube':
      return <YouTubeIcon className="h-4 w-4" />;
    default:
      return <Mail className="h-4 w-4" />;
  }
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onDownloadCv }) => {
  const [portraitMissing, setPortraitMissing] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#090909] pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle architectural background grid & restrained metallic gold radial aura */}
      <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#C5A46D]/[0.07] blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-[#E2C99C]/[0.04] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            <div className="hero-stagger inline-flex items-center gap-3 rounded-full border border-[#C5A46D]/30 bg-[#121212]/90 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#E2C99C]">
                {PROFILE.heroLabel}
              </span>
            </div>

            <h1 className="hero-stagger mt-7 font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight text-white leading-[0.98]">
              {PROFILE.heroHeadline[0]}
              <br />
              <span className="gold-gradient-text">{PROFILE.heroHeadline[1]}</span>
            </h1>

            <p className="hero-stagger mt-5 font-display text-lg sm:text-2xl font-semibold tracking-wide text-white/85 leading-snug">
              {PROFILE.heroSecondaryHeadline[0]}{' '}
              <span className="text-[#C5A46D]">{PROFILE.heroSecondaryHeadline[1]}</span>
            </p>

            <p className="hero-stagger mt-5 max-w-xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A46D] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] shadow-[0_12px_35px_-12px_rgba(197,164,109,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#E2C99C]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <motion.button
                type="button"
                onClick={onDownloadCv}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#121212]/90 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C5A46D] hover:text-[#E2C99C] cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#C5A46D]" />
                Download My CV
              </motion.button>
            </div>

            {/* Social Links & Role Descriptor */}
            <div className="hero-stagger mt-10 flex flex-col sm:flex-row sm:items-center gap-5 border-t border-white/10 pt-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noreferrer'}
                    title={
                      link.isPlaceholder
                        ? `${link.label} — ${link.placeholderNote}`
                        : link.label
                    }
                    className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#121212] px-4 py-2 text-xs text-[#A1A1AA] transition-all hover:border-[#C5A46D]/60 hover:text-white"
                  >
                    <span className="text-[#C5A46D] transition-transform group-hover:scale-110">
                      <SocialIcon id={link.id} />
                    </span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Cinematic Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="hero-portrait relative mx-auto max-w-md lg:max-w-none">
              {/* Outer subtle gold offset frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] border border-[#C5A46D]/25 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 h-28 w-28 rounded-br-[2rem] border-r-2 border-b-2 border-[#C5A46D]/60 pointer-events-none"
              />

              <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 bg-[#121212] aspect-square shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)]">
                {/* Cinematic vignette & lighting */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#090909]/90 via-transparent to-[#090909]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(197,164,109,0.14),transparent_55%)]"
                />

                {!portraitMissing ? (
                  <img
                    src={PROFILE.portraitAsset}
                    alt={`${PROFILE.name} — ${PROFILE.title}`}
                    onError={() => setPortraitMissing(true)}
                    className="h-full w-full object-cover object-center contrast-[1.03] transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#181818] via-[#121212] to-[#090909] p-8 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#C5A46D]/45 bg-[#C5A46D]/10 text-[#E2C99C]">
                      <Camera className="h-8 w-8" />
                    </div>
                    <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#C5A46D]">
                      Profile Photograph Slot
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-white">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-2 max-w-xs text-xs text-[#A1A1AA] leading-relaxed">
                      Add your high-resolution portrait photo at{' '}
                      <code className="rounded bg-black/60 px-1.5 py-0.5 font-mono-tech text-[11px] text-[#E2C99C]">
                        public{PROFILE.portraitAsset}
                      </code>{' '}
                      to display it automatically inside this cinematic frame.
                    </p>
                    <div className="mt-5 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                      Recommended: 4:5 Portrait · Dark Background
                    </div>
                  </div>
                )}

                {/* Editorial Overlay Badge */}
                <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-4 rounded-xl border border-white/10 bg-[#090909]/80 backdrop-blur-md px-4 py-3">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
                      {PROFILE.location}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-white">
                      {PROFILE.title}
                    </p>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#E2C99C]">
                    &apos;26
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 lg:mt-16 flex items-center justify-between border-t border-white/10 pt-6">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#A1A1AA]">
            Web Development · Content Creation · Digital Strategy
          </span>
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#E2C99C] hover:text-white transition-colors"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C5A46D]/40"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#C5A46D]" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
};
