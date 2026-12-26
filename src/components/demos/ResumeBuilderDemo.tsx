import { useEffect, useState } from 'react';
import { Printer, RotateCcw } from 'lucide-react';
import { themeConfig } from '../../data/themeConfig';

interface ResumeData {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  summary: string;
  education: string;
  skills: string;
  projectsText: string;
}

const DEFAULT_RESUME: ResumeData = {
  name: themeConfig.brand.fullName,
  role: 'AI/ML & Python Backend Developer',
  location: 'Hyderabad, India',
  email: themeConfig.contact.email,
  phone: themeConfig.contact.phone,
  github: 'github.com/surendrakummukuri',
  summary:
    'Final-year B.Tech (AI & ML) student building clean REST APIs with Python, FastAPI, and SQL, plus practical AI assistants and lightweight web tools.',
  education:
    'B.Tech in Artificial Intelligence & Machine Learning — Sree Vahini Institute of Science & Technology, Tiruvuru (JNTUK) · CGPA 7.6 · 2026',
  skills:
    'Python, FastAPI, SQL, REST APIs, Machine Learning, NLP, JavaScript, Alpine.js, Git, Linux / WSL2',
  projectsText: [
    'ShopKart | Python, FastAPI, SQL | E-commerce REST API covering auth, products, cart, and orders.',
    'PA AI | Python, FastAPI, Telegram Bot | Personal assistant bridging a web UI with a Telegram bot.',
    'Resume Builder | Vanilla JS, Alpine.js, FastAPI | Live-updating form-to-PDF resume web app.',
  ].join('\n'),
};

const STORAGE_RESUME = 'resume_builder_demo_v1';

export function ResumeBuilderDemo() {
  const [template, setTemplate] = useState<'editorial' | 'clean'>('editorial');
  const [data, setData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RESUME);
      return saved ? (JSON.parse(saved) as ResumeData) : DEFAULT_RESUME;
    } catch {
      return DEFAULT_RESUME;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RESUME, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const update = (key: keyof ResumeData, value: string) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const skillsList = data.skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const projectLines = data.projectsText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [title = '', stack = '', desc = ''] = line.split('|').map((p) => p.trim());
      return { title, stack, desc };
    });

  return (
    <div className="grid h-full grid-cols-1 gap-5 text-slate-100 lg:grid-cols-12">
      {/* Live Form Controls */}
      <div className="space-y-3 overflow-y-auto pr-1 lg:col-span-5" style={{ maxHeight: 470 }}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <div className="flex gap-1.5">
            {(['editorial', 'clean'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTemplate(t)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize transition ${
                  template === t
                    ? 'bg-[#3b82f6] text-white'
                    : 'bg-white/[0.06] text-slate-300 hover:bg-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setData(DEFAULT_RESUME)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-white/10"
          >
            <RotateCcw size={11} />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
              Full Name
            </span>
            <input
              value={data.name}
              onChange={(e) => update('name', e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
              Location
            </span>
            <input
              value={data.location}
              onChange={(e) => update('location', e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Role Headline
          </span>
          <input
            value={data.role}
            onChange={(e) => update('role', e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
          />
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
              Email
            </span>
            <input
              value={data.email}
              onChange={(e) => update('email', e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
              Phone
            </span>
            <input
              value={data.phone}
              onChange={(e) => update('phone', e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Summary
          </span>
          <textarea
            rows={2}
            value={data.summary}
            onChange={(e) => update('summary', e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Skills (comma-separated)
          </span>
          <input
            value={data.skills}
            onChange={(e) => update('skills', e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Projects (Title | Stack | Summary)
          </span>
          <textarea
            rows={3}
            value={data.projectsText}
            onChange={(e) => update('projectsText', e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[11px] text-white outline-none focus:border-[#3b82f6]"
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Education
          </span>
          <input
            value={data.education}
            onChange={(e) => update('education', e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#3b82f6]"
          />
        </label>

        <button
          type="button"
          onClick={() => window.print()}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-xs font-semibold text-[#0d121f] transition hover:bg-[#dbeafe]"
        >
          <Printer size={14} />
          Print / Save as PDF
        </button>
      </div>

      {/* Live Printable Resume Sheet */}
      <div className="lg:col-span-7">
        <div
          id="printable-resume"
          className="h-full overflow-y-auto rounded-xl bg-white p-6 text-[#0f172a] shadow-2xl sm:p-8"
          style={{ maxHeight: 470 }}
        >
          <div className="border-b border-slate-200 pb-4">
            <h3
              className={`leading-none text-[#0f172a] ${
                template === 'editorial'
                  ? 'font-serif text-4xl tracking-tight'
                  : 'font-sans text-2xl font-bold tracking-tight'
              }`}
            >
              {data.name || 'Your Name'}
            </h3>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#0e63dc]">
              {data.role}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600">
              <span>{data.location}</span>
              <span>{data.email}</span>
              <span>{data.phone}</span>
              <span>{data.github}</span>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Summary
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">{data.summary}</p>
          </div>

          <div className="mt-4">
            <h4 className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Projects
            </h4>
            <div className="mt-2 space-y-2.5">
              {projectLines.map((p, idx) => (
                <div key={p.title + idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900">{p.title}</span>
                    <span className="font-mono text-[10px] text-[#0e63dc]">{p.stack}</span>
                  </div>
                  {p.desc && <p className="mt-0.5 text-[11px] text-slate-600">{p.desc}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Skills
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skillsList.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Education
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">{data.education}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
