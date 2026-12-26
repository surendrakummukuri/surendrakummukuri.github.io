import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { themeConfig } from '../data/themeConfig';
import { ProjectMockup } from './ProjectMockup';
import type { DemoProjectId } from './ProjectWorkspaceModal';

interface ProjectsSectionProps {
  onLaunchDemo: (id: DemoProjectId) => void;
}

export function ProjectsSection({ onLaunchDemo }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative w-full border-t border-white/[0.06] bg-[#0a0f1a] py-24 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#9ecbff]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-blue)' }}
              />
              Selected Projects · Live Demos
            </p>
            <h2 className="font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              Three projects, running{' '}
              <span className="italic text-[var(--accent-sky)]">right here.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-xs text-sm leading-relaxed text-slate-400 md:text-right">
              Launch ShopKart, PA AI, or Resume Builder interactively inside the same site — zero separate tabs required.
            </p>
            <button
              type="button"
              onClick={() => onLaunchDemo('shopkart')}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#0d121f] shadow-lg transition hover:bg-[#dbeafe]"
            >
              <Play size={12} fill="currentColor" />
              <span>Open Live Project Lab</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {themeConfig.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111827]/75 transition-all duration-300 hover:border-[var(--accent-blue)]/45 hover:bg-[#141c2e]"
            >
              {/* Visual Preview Frame (click to launch live demo) */}
              <button
                type="button"
                onClick={() => onLaunchDemo(project.id as DemoProjectId)}
                aria-label={`Launch ${project.title} live demo`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] text-left"
              >
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                  <ProjectMockup variant={project.variant} />
                </div>
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/95 backdrop-blur-md">
                  {project.badge}
                </span>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-[#0d121f] opacity-0 shadow-md transition group-hover:opacity-100">
                  <Play size={9} fill="currentColor" />
                  Run
                </span>
              </button>

              {/* Project Meta */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h3 className="font-serif text-3xl leading-none text-white">
                      {project.title}
                    </h3>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-white hover:bg-white hover:text-[#0d121f]"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Real architecture flow from data.js */}
                  <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5">
                    {project.arch.map((step, i) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="font-mono text-[9px] text-slate-200">{step}</span>
                        {i < project.arch.length - 1 && (
                          <span className="font-mono text-[9px] text-[var(--accent-sky)]">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onLaunchDemo(project.id as DemoProjectId)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-blue)] px-3.5 py-1.5 text-[11px] font-medium text-white transition hover:brightness-110"
                  >
                    <Play size={10} fill="currentColor" />
                    <span>Try live</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
