import { motion } from 'framer-motion';
import { themeConfig } from '../data/themeConfig';
import { PortraitArtwork } from './PortraitArtwork';

interface AboutSectionProps {
  portraitUrl: string;
  brandName: string;
}

export function AboutSection({ portraitUrl, brandName }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="about-sky-surface relative w-full overflow-hidden py-24 text-[#0e1726] sm:py-28 lg:py-32"
    >
      {/* Subtle architectural paper grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(14, 23, 38, 0.12) 0.5px, transparent 0.5px)',
          backgroundSize: '4px 4px',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        {/* Left: Royal-blue arch portrait frame */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-start"
        >
          <div
            className="relative aspect-[4/4.85] w-full max-w-[390px] overflow-hidden rounded-t-full shadow-arch-glow"
            style={{ backgroundColor: 'var(--bg-arch)' }}
          >
            {/* Subtle top halo inside arch */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 24%, rgba(255,255,255,0.18) 0%, transparent 56%)',
              }}
            />

            <div className="absolute inset-x-0 bottom-0 flex h-[96%] items-end justify-center">
              <PortraitArtwork
                portraitUrl={portraitUrl}
                alt={`${brandName} portrait`}
                variant="arch"
                className="h-full w-auto max-w-none"
              />
            </div>

            {/* Editorial micro caption along arch bottom with legibility scrim */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#062458]/90 via-[#062458]/48 to-transparent" />
            <p className="absolute bottom-3.5 left-0 right-0 text-center font-mono text-[9px] uppercase tracking-[0.24em] text-white drop-shadow-[0_1px_6px_rgba(4,16,42,0.85)]">
              {themeConfig.brand.portraitCaption}
            </p>
          </div>
        </motion.div>

        {/* Right: Editorial serif bio & 4-column stats */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#173053]/80">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--bg-arch)' }}
            />
            <span>{themeConfig.about.eyebrow}</span>
          </div>

          <h2 className="font-serif text-[2.45rem] leading-[1.06] tracking-[-0.015em] text-[#0e1726] sm:text-[3.35rem] lg:text-[3.75rem]">
            {themeConfig.about.headline.prefix}
            <span className="italic text-white">
              {themeConfig.about.headline.highlight}
            </span>
            {themeConfig.about.headline.suffix}
          </h2>

          <p className="mt-7 max-w-xl text-sm font-normal leading-relaxed text-[#183152]/85 sm:text-[15px]">
            {themeConfig.about.body}
          </p>

          {/* 4-column highlights row */}
          <div className="mt-11 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-[#0e1726]/15 pt-8 sm:grid-cols-4">
            {themeConfig.about.stats.map((item) => (
              <div key={item.value}>
                <p className="font-serif text-[1.85rem] leading-none tracking-tight text-[#0e1726] sm:text-[2.1rem]">
                  {item.value}
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#173053]/75">
                  {item.label}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#173053]/55">
                  {item.sublabel}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
