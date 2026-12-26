import { motion } from 'framer-motion';
import { themeConfig } from '../data/themeConfig';

export function WorkSection() {
  return (
    <section
      id="work"
      className="relative w-full border-t border-white/[0.06] bg-[#0d121f] py-24 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#9ecbff]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-blue)' }}
              />
              What I Build
            </p>
            <h2 className="font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              APIs, assistants &amp;{' '}
              <span className="italic text-[var(--accent-sky)]">working tools.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Final-year B.Tech (AI &amp; ML) student focused on Python backend engineering, practical AI/ML workflows, and freelance builds.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08]">
          {themeConfig.work.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-slate-300">{item.index}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {item.period}
                </p>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-serif text-2xl text-white sm:text-[1.85rem]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--accent-sky)]">{item.subtitle}</p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-slate-300/90">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent-blue)' }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
