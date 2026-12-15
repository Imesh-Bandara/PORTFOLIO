import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart2,
  CalendarRange,
  ExternalLink,
  Film,
  LayoutTemplate,
  Play,
  X,
} from 'lucide-react';
import {
  CREATIVE_ASSET_SLOTS,
  CREATIVE_SHOWCASE,
  KUPPILAB_VIDEO_SLOTS,
  PRODUCTION_PIPELINE,
  type CreativeVideoSlot,
} from '../../data/creative';
import { SOCIAL_LINKS } from '../../data/profile';
import { YouTubeIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';

const AssetSlotCard: React.FC<{
  title: string;
  assetPath: string;
  caption: string;
  icon: React.ReactNode;
}> = ({ title, assetPath, caption, icon }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="gsap-reveal-card gold-glow-hover overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-all">
      <div
        className={`aspect-[16/10] overflow-hidden border-b border-white/10 ${
          assetPath.includes('kuppilab-logo') ? 'bg-white p-4' : 'bg-[#090909]'
        }`}
      >
        {!failed ? (
          <img
            src={assetPath}
            alt={title}
            onError={() => setFailed(true)}
            className={`h-full w-full transition-transform duration-500 hover:scale-[1.03] ${
              assetPath.includes('kuppilab-logo') ? 'object-contain' : 'object-cover'
            }`}
          />
        ) : (
          <div className="flex h-full flex-col justify-between p-5 bg-gradient-to-br from-[#181818] to-[#090909]">
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C5A46D]/35 bg-[#121212] text-[#C5A46D]">
                {icon}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Screenshot Slot
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{title}</p>
              <code className="mt-1.5 inline-block break-all rounded bg-black/70 px-2 py-0.5 font-mono-tech text-[10px] text-[#E2C99C]">
                public{assetPath}
              </code>
            </div>
          </div>
        )}
      </div>
      <div className="p-5">
        <h4 className="font-display text-base font-bold text-white">{title}</h4>
        <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">{caption}</p>
      </div>
    </div>
  );
};

const VideoThumbnailCard: React.FC<{
  video: CreativeVideoSlot;
  onPlay: (video: CreativeVideoSlot) => void;
}> = ({ video, onPlay }) => {
  const [thumbSrc, setThumbSrc] = useState(video.thumbnailAsset);
  const [thumbFailed, setThumbFailed] = useState(false);

  const handleImgError = () => {
    if (thumbSrc !== video.fallbackThumbnailAsset) {
      setThumbSrc(video.fallbackThumbnailAsset);
    } else {
      setThumbFailed(true);
    }
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="gsap-reveal-card gold-glow-hover group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-all"
    >
      <div>
        <div className="relative aspect-video overflow-hidden bg-[#090909]">
          {!thumbFailed ? (
            <img
              src={thumbSrc}
              alt={video.title}
              onError={handleImgError}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#181818] via-[#111111] to-[#090909] p-5">
              <span className="font-mono-tech text-[10px] text-[#E2C99C]">
                {video.tag}
              </span>
              <p className="font-display text-base font-bold text-white pr-12">{video.title}</p>
            </div>
          )}

          {/* Subtle gradient & top tag */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-black/35" />
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#C5A46D]/50 bg-[#090909]/85 backdrop-blur-sm px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#E2C99C]">
              {video.tag}
            </span>
            <span className="rounded-full bg-[#090909]/80 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#A1A1AA]">
              {video.publishedDate}
            </span>
          </div>

          {/* Interactive Play Button */}
          <button
            type="button"
            onClick={() => onPlay(video)}
            aria-label={`Play ${video.title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/45 cursor-pointer"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E2C99C]/80 bg-[#090909]/85 text-[#E2C99C] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C5A46D] group-hover:text-[#090909]">
              <Play className="h-5 w-5 fill-current ml-0.5" />
            </span>
          </button>
        </div>

        <div className="p-5">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
            {video.format}
          </p>
          <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-white leading-snug line-clamp-2">
            {video.title}
          </h3>
          <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">{video.objective}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5">
        <button
          type="button"
          onClick={() => onPlay(video)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E2C99C] hover:text-white transition-colors cursor-pointer"
        >
          <Play className="h-3.5 w-3.5 text-[#C5A46D]" />
          Watch Preview
        </button>
        <a
          href={video.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#A1A1AA] hover:text-[#E2C99C] transition-colors"
        >
          YouTube
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </motion.article>
  );
};

export const CreativeWorkSection: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<CreativeVideoSlot | null>(null);
  const youtubeLink = SOCIAL_LINKS.find((s) => s.id === 'youtube');

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  const slotIcons = [
    <CalendarRange key="cal" className="h-4 w-4" />,
    <BarChart2 key="bar" className="h-4 w-4" />,
    <LayoutTemplate key="lay" className="h-4 w-4" />,
  ];

  return (
    <section
      id="creative-work"
      className="relative border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="04 / KuppiLab & Digital Media"
            title={CREATIVE_SHOWCASE.headline}
            subtitle={CREATIVE_SHOWCASE.subheadline}
          />

          <a
            href={youtubeLink?.href ?? CREATIVE_SHOWCASE.channelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#C5A46D]/60 bg-[#121212] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2C99C] transition-colors hover:bg-[#C5A46D] hover:text-[#090909]"
          >
            <YouTubeIcon className="h-4 w-4" />
            Visit {CREATIVE_SHOWCASE.channelHandle} Channel
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Honesty / Authenticity Notice */}
        <div className="mt-8 rounded-xl border border-white/10 bg-[#121212] px-5 py-3.5 text-xs text-[#A1A1AA]">
          <span className="font-semibold text-[#C5A46D]">Live Channel Integration:</span>{' '}
          {CREATIVE_SHOWCASE.note}
        </div>

        {/* Real @KuppiLab Video Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {KUPPILAB_VIDEO_SLOTS.map((video) => (
            <VideoThumbnailCard
              key={video.id}
              video={video}
              onPlay={(v) => setActiveVideo(v)}
            />
          ))}
        </div>

        {/* 4-Stage Video Production & Analytics Pipeline */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#C5A46D]">
            <Film className="h-4 w-4" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em]">
              End-to-End Content Production Workflow
            </span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTION_PIPELINE.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-white/10 bg-[#181818] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[#C5A46D]">
                    STEP {stage.step}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#A1A1AA]">{stage.tool}</span>
                </div>
                <h4 className="mt-3 font-display text-base font-bold text-white">
                  {stage.title}
                </h4>
                <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Planning, Analytics & Platform Screenshots Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CREATIVE_ASSET_SLOTS.map((slot, idx) => (
            <AssetSlotCard
              key={slot.id}
              title={slot.title}
              assetPath={slot.assetPath}
              caption={slot.caption}
              icon={slotIcons[idx % slotIcons.length]}
            />
          ))}
        </div>
      </div>

      {/* Embedded YouTube Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#C5A46D]/35 bg-[#121212] text-white"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
                    {activeVideo.tag} · {activeVideo.publishedDate}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold">
                    {activeVideo.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C5A46D]/50 px-3.5 py-1.5 text-xs font-medium text-[#E2C99C] hover:bg-[#C5A46D] hover:text-[#090909] transition-colors"
                  >
                    Open on YouTube
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Close video preview"
                    className="rounded-full border border-white/15 p-2 text-[#A1A1AA] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="aspect-video bg-[#090909]">
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeVideoId}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
