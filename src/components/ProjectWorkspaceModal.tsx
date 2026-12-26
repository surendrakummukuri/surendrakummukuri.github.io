import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ShopKartDemo } from './demos/ShopKartDemo';
import { PaAiDemo } from './demos/PaAiDemo';
import { ResumeBuilderDemo } from './demos/ResumeBuilderDemo';

export type DemoProjectId = 'shopkart' | 'pa-ai' | 'resume-builder';

interface ProjectWorkspaceModalProps {
  activeProject: DemoProjectId | null;
  onSelectProject: (id: DemoProjectId) => void;
  onClose: () => void;
}

const DEMO_TABS: { id: DemoProjectId; label: string; tagline: string; repoUrl: string }[] = [
  {
    id: 'shopkart',
    label: 'ShopKart',
    tagline: 'E-commerce Storefront & REST API',
    repoUrl: 'https://github.com/surendrakummukuri/shopkart',
  },
  {
    id: 'pa-ai',
    label: 'PA AI',
    tagline: 'Personal Assistant & Telegram Mirror',
    repoUrl: 'https://github.com/surendrakummukuri/pa-ai',
  },
  {
    id: 'resume-builder',
    label: 'Resume Builder',
    tagline: 'Live Form-to-PDF Builder',
    repoUrl: 'https://github.com/surendrakummukuri/resume-builder',
  },
];

export function ProjectWorkspaceModal({
  activeProject,
  onSelectProject,
  onClose,
}: ProjectWorkspaceModalProps) {
  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject, onClose]);

  if (!activeProject) return null;

  const currentTab = DEMO_TABS.find((t) => t.id === activeProject) ?? DEMO_TABS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040712]/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${currentTab.label} interactive live demo`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f1626] shadow-2xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b101c] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {DEMO_TABS.map((t) => {
              const active = t.id === activeProject;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectProject(t.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-white text-[#0d121f]'
                      : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
            <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 md:inline">
              {currentTab.tagline}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={currentTab.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-slate-200 transition hover:bg-white/10 sm:inline-flex"
            >
              <span>View Repo</span>
              <ExternalLink size={12} />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close live project demo"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Active interactive project body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeProject === 'shopkart' && <ShopKartDemo />}
          {activeProject === 'pa-ai' && <PaAiDemo />}
          {activeProject === 'resume-builder' && <ResumeBuilderDemo />}
        </div>
      </div>
    </div>
  );
}
