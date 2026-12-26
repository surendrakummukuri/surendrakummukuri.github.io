import { motion } from 'framer-motion';
import { themeConfig } from '../data/themeConfig';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full border-t border-white/[0.06] bg-[#0d121f] py-24 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#9ecbff]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-blue)' }}
            />
            Skills &amp; Stack
          </p>
          <h2 className="font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            From SQL schemas to{' '}
            <span className="italic text-[var(--accent-sky)]">AI-powered APIs.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {themeConfig.skills.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-colors hover:border-[var(--accent-blue)]/35 hover:bg-white/[0.04]"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-white">
                  {group.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {group.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-[#141c2e]/70 px-2.5 py-1 text-[11px] text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
