import type { PreviewVariant } from '../data/themeConfig';

interface ProjectMockupProps {
  variant: PreviewVariant;
  className?: string;
}

export function ProjectMockup({ variant, className = '' }: ProjectMockupProps) {
  if (variant === 'shopkart') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#12161f] text-white ${className}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 25% 18%, rgba(59,130,246,0.28) 0%, transparent 52%), linear-gradient(160deg, #101520 0%, #192132 100%)',
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-5 pb-12">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-slate-300/80">
            <span>ShopKart · API v1</span>
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-emerald-300">
              200 OK
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {['GET /products', 'POST /cart', 'POST /orders'].map((route, i) => (
              <div
                key={route}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm"
              >
                <p className="font-mono text-[7px] text-[#93c5fd]">{route}</p>
                <div className="mt-2 h-1.5 w-full rounded bg-white/15" />
                <div className="mt-1 h-1.5 w-2/3 rounded bg-white/10" />
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="font-mono text-[7px] text-slate-400">SQL</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      i === 0 ? 'bg-emerald-400' : 'bg-[#60a5fa]'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'paai') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#e53617] text-[#fff6f2] ${className}`}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 82% 18%, #ff8a62 0%, transparent 45%), linear-gradient(135deg, #c72409 0%, #e53617 55%, #f0512a 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-5 pb-12">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-white/85">
            <span>PA AI · Web + Bot</span>
            <span className="rounded-full border border-white/40 px-2 py-0.5">Telegram</span>
          </div>

          <div className="flex items-end justify-between gap-3">
            <p className="font-serif text-3xl leading-[0.92] tracking-tight sm:text-[2.1rem]">
              Personal
              <br />
              <span className="italic">assistant</span> UI.
            </p>
            <div className="w-[46%] space-y-1.5 rounded-lg bg-white p-2.5 text-[#141820] shadow-xl">
              <div className="w-4/5 rounded bg-[#f1f5f9] px-2 py-1 text-[7px] text-slate-600">
                Remind me at 7 PM
              </div>
              <div className="ml-auto w-5/6 rounded bg-[#0e63dc] px-2 py-1 text-[7px] text-white">
                Done · synced to Telegram
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'resume') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#f2f0ea] text-[#17202e] ${className}`}
      >
        <div className="flex h-full flex-col justify-between p-5 pb-12">
          <div className="flex items-center justify-between border-b border-black/10 pb-2 font-mono text-[8px] uppercase tracking-[0.22em] text-neutral-500">
            <span>Resume Builder</span>
            <span>Alpine.js → PDF</span>
          </div>

          <div className="grid flex-1 grid-cols-12 gap-3 pt-3">
            {/* Form side */}
            <div className="col-span-5 flex flex-col justify-center space-y-2">
              <div className="rounded border border-black/10 bg-white px-2 py-1.5">
                <div className="h-1 w-8 rounded bg-[#0e63dc]/60" />
                <div className="mt-1 h-1.5 w-full rounded bg-black/15" />
              </div>
              <div className="rounded border border-black/10 bg-white px-2 py-1.5">
                <div className="h-1 w-10 rounded bg-black/25" />
                <div className="mt-1 h-1.5 w-4/5 rounded bg-black/15" />
              </div>
              <div className="rounded bg-[#0e1726] py-1 text-center font-mono text-[7px] uppercase tracking-widest text-white">
                Export PDF
              </div>
            </div>
            {/* Live preview sheet */}
            <div className="col-span-7 flex flex-col justify-between rounded-md border border-black/10 bg-white p-3 shadow-sm">
              <div>
                <p className="font-serif text-base leading-none text-[#0e1726]">
                  Surendra K.
                </p>
                <p className="mt-0.5 font-mono text-[6px] uppercase tracking-wider text-[#0e63dc]">
                  AI/ML &amp; Python Backend
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="h-1 w-full rounded bg-black/15" />
                <div className="h-1 w-5/6 rounded bg-black/10" />
                <div className="h-1 w-2/3 rounded bg-black/10" />
              </div>
              <div className="flex gap-1">
                <span className="h-2 w-8 rounded bg-[#e5eef9]" />
                <span className="h-2 w-10 rounded bg-[#e5eef9]" />
                <span className="h-2 w-6 rounded bg-[#e5eef9]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'architecture') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0c121e] text-slate-200 ${className}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 70% 25%, rgba(59,130,246,0.22) 0%, transparent 52%)',
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-5">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">
            <span>System Flow</span>
            <span className="text-[#93c5fd]">FastAPI + SQL</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            {['Client', 'FastAPI', 'Logic', 'SQL DB'].map((node, idx) => (
              <div key={node} className="flex flex-1 items-center gap-1.5">
                <div className="flex-1 rounded-md border border-white/15 bg-white/[0.04] px-2 py-3 text-center font-mono text-[8px] text-white">
                  {node}
                </div>
                {idx < 3 && <span className="text-[10px] text-[#60a5fa]">→</span>}
              </div>
            ))}
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#0e63dc] to-[#60a5fa]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#10141c] font-mono text-[10px] text-slate-300 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[8px] text-slate-500">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
        </div>
        <span>wsl2 — uvicorn</span>
      </div>
      <div className="space-y-1.5 p-4 text-[9px] leading-relaxed">
        <p>
          <span className="text-[#60a5fa]">$</span> uvicorn app.main:app --reload
        </p>
        <p className="text-slate-400">INFO: Uvicorn running on http://127.0.0.1:8000</p>
        <p className="text-emerald-300">INFO: SQL tables synced &amp; ready</p>
        <p className="text-slate-400">INFO: &quot;GET /api/products HTTP/1.1&quot; 200 OK</p>
      </div>
    </div>
  );
}
