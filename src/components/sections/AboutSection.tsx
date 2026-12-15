import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Compass, GraduationCap, Sparkles, Video } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

const HIGHLIGHT_ICONS = [GraduationCap, Sparkles, Code2, Video];

export const AboutSection: React.FC = () => {
  const [portraitMissing, setPortraitMissing] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Brand Manifesto Strip */}
        <div className="gsap-reveal-card mb-16 rounded-2xl border border-[#C5A46D]/25 bg-[#090909] p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-1.5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#C5A46D]">
                Brand Statement
              </p>
              {PROFILE.brandStatement.map((line, i) => (
                <p
                  key={line}
                  className={`font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight ${
                    i === 1 ? 'gold-gradient-text' : 'text-white'
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8">
              <p className="font-serif-editorial italic text-lg sm:text-xl text-[#E2C99C] leading-relaxed">
                &ldquo;{PROFILE.supportingStatement}&rdquo;
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Portrait & Identity Card */}
          <div className="lg:col-span-5">
            <div className="gsap-parallax relative overflow-hidden rounded-2xl border border-white/10 bg-[#181818]">
              <div className="aspect-square overflow-hidden bg-[#090909]">
                {!portraitMissing ? (
                  <img
                    src={PROFILE.portraitAsset}
                    alt={`${PROFILE.name} editorial portrait`}
                    onError={() => setPortraitMissing(true)}
                    className="h-full w-full object-cover object-center grayscale-[10%] contrast-105"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#181818] via-[#101010] to-[#090909] p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                        Editorial Profile
                      </span>
                      <Compass className="h-4 w-4 text-[#C5A46D]" />
                    </div>
                    <div>
                      <p className="font-serif-editorial italic text-3xl text-[#E2C99C]">
                        {PROFILE.name}
                      </p>
                      <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">
                        Upload your portrait at{' '}
                        <code className="font-mono-tech text-[#E2C99C]">
                          public{PROFILE.portraitAsset}
                        </code>{' '}
                        to populate both hero and editorial profile frames.
                      </p>
                    </div>
                    <div className="border-t border-white/10 pt-4 flex items-center justify-between text-[11px] font-mono-tech text-[#A1A1AA]">
                      <span>SLIIT · IT &apos;27</span>
                      <span className="text-[#C5A46D]">Malabe, LK</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="border-t border-white/10 bg-[#181818] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs text-white">
                  <Award className="h-4 w-4 text-[#C5A46D]" />
                  <span>Technology &amp; Creative Execution</span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
                  B.Sc. (Hons) IT
                </span>
              </div>
            </div>
          </div>

          {/* Authentic Narrative & 4 Pillar Badges */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="01 / About Me"
              title={ABOUT_CONTENT.headline}
            />

            <div className="mt-7 space-y-4 text-base text-[#A1A1AA] leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? 'text-white/95 font-medium text-lg' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.value}
                    whileHover={{ y: -3 }}
                    className="gsap-reveal-card gold-glow-hover rounded-xl border border-white/10 bg-[#181818] p-5 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                        {item.label}
                      </span>
                      <Icon className="h-4 w-4 text-[#C5A46D]" />
                    </div>
                    <p className="mt-2.5 font-display text-lg font-bold text-white">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
