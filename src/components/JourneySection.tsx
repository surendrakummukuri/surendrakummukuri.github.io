import { motion } from 'framer-motion';
import { themeConfig } from '../data/themeConfig';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative w-full border-t border-white/[0.06] bg-[#0a0f1a] py-24 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#9ecbff]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-blue)' }}
              />
              Journey
            </p>
            <h2 className="font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl">
              My path into <span className="italic text-[var(--accent-sky)]">AI &amp; backend</span>{' '}
              engineering.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              From starting B.Tech in AI &amp; ML to shipping ShopKart, PA AI, and Resume Builder.
            </p>
          </div>

          <div className="relative lg:col-span-8">
            <div className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10" />
            <div className="space-y-10">
              {themeConfig.journey.map((step, idx) => (
                <motion.div
                  key={step.year + step.title}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="relative pl-10"
                >
                  <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent-blue)]/45 bg-[#0a0f1a]">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-blue)]" />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-mono text-xs text-[var(--accent-sky)]">
                      {step.year}
                    </span>
                    <h3 className="font-serif text-2xl text-white sm:text-[1.75rem]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {step.subtitle}
                  </p>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
