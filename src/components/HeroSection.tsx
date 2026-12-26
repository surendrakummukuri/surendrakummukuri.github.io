import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { themeConfig } from '../data/themeConfig';
import { PortraitArtwork } from './PortraitArtwork';
import { ProjectMockup } from './ProjectMockup';

interface HeroSectionProps {
  eyebrow: string;
  roleLine1: string;
  roleLine2: string;
  signature: string;
  portraitUrl: string;
}

export function HeroSection({
  eyebrow,
  roleLine1,
  roleLine2,
  signature,
  portraitUrl,
}: HeroSectionProps) {
  const repeatedCards = [...themeConfig.marqueeCards, ...themeConfig.marqueeCards];

  return (
    <section
      id="top"
      className="hero-navy-surface relative flex min-h-screen w-full flex-col justify-end overflow-hidden pt-20"
    >
      {/* Subtle grain texture */}
      <div className="grain-overlay absolute inset-0" />

      {/* Horizontal Floating Project Preview Strip (behind portrait) */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-[15%] z-10 overflow-hidden sm:top-[16%]"
        aria-hidden="true"
      >
        {/* Edge vignette fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 sm:w-44"
          style={{
            background: 'linear-gradient(90deg, var(--bg-hero) 0%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 sm:w-44"
          style={{
            background: 'linear-gradient(270deg, var(--bg-hero) 0%, transparent 100%)',
          }}
        />

        <div className="hero-marquee-track pointer-events-auto gap-6 px-3 sm:gap-8">
          {repeatedCards.map((card, idx) => (
            <div
              key={`${card.id}-${idx}`}
              className="group relative aspect-[16/10] w-[260px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#121826] shadow-editorial-card transition-transform duration-500 hover:-translate-y-1 sm:w-[340px] lg:w-[400px]"
            >
              <ProjectMockup variant={card.variant} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Centered Cutout Portrait overlapping the card strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-[320px] justify-center sm:w-[400px] lg:w-[470px] xl:w-[510px]"
        >
          <PortraitArtwork
            portraitUrl={portraitUrl}
            alt={`${signature} editorial portrait`}
            variant="hero"
            className="h-auto max-h-[82vh] w-full"
          />
        </motion.div>
      </div>

      {/* Subtle bottom depth scrim for crisp headline legibility */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-60"
        style={{
          background:
            'linear-gradient(180deg, rgba(13, 18, 31, 0) 0%, rgba(13, 18, 31, 0.62) 72%, rgba(13, 18, 31, 0.86) 100%)',
        }}
      />

      {/* Foreground Editorial Copy Row */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-6 pb-12 pt-44 sm:px-10 sm:pb-16 lg:flex-row lg:items-end lg:px-14">
        {/* Bottom-left identity + headline + pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md"
        >
          <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-slate-300/80 sm:text-[11px]">
            {eyebrow}
          </p>
          <h1 className="font-serif text-[3.1rem] leading-[0.94] tracking-[-0.02em] text-white sm:text-[4.25rem] lg:text-[4.85rem]">
            {roleLine1}
            <br />
            {roleLine2}
          </h1>

          <a
            href="#projects"
            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-6 text-xs font-medium text-[#0e1726] shadow-lg transition-all duration-300 hover:bg-[#e7f1ff] hover:shadow-xl sm:text-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1b2437] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[var(--accent-blue)]">
              <ArrowRight size={15} />
            </span>
            <span>{themeConfig.brand.ctaLabel}</span>
          </a>
        </motion.div>

        {/* Bottom-right quote + handwritten signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[250px] lg:pb-2 lg:text-left"
        >
          <p className="text-xs font-light leading-relaxed text-slate-100/90 drop-shadow-[0_1px_10px_rgba(8,12,24,0.85)] sm:text-[13px]">
            {themeConfig.brand.quote}
          </p>
          <p className="mt-2 font-script text-3xl text-white drop-shadow-[0_1px_10px_rgba(8,12,24,0.85)] sm:text-4xl">
            {signature}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
