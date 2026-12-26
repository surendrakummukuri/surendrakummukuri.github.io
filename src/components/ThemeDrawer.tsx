import { useRef, useState } from 'react';
import { Palette, RotateCcw, Upload, X } from 'lucide-react';
import { THEME_PRESETS, type ThemePalette } from '../data/themeConfig';

interface ThemeDrawerProps {
  activePaletteId: string;
  onSelectPalette: (palette: ThemePalette) => void;
  brandWordmark: string;
  onChangeWordmark: (value: string) => void;
  eyebrow: string;
  onChangeEyebrow: (value: string) => void;
  roleLine1: string;
  onChangeRoleLine1: (value: string) => void;
  roleLine2: string;
  onChangeRoleLine2: (value: string) => void;
  signature: string;
  onChangeSignature: (value: string) => void;
  portraitUrl: string;
  onChangePortraitUrl: (value: string) => void;
  onReset: () => void;
}

export function ThemeDrawer({
  activePaletteId,
  onSelectPalette,
  brandWordmark,
  onChangeWordmark,
  eyebrow,
  onChangeEyebrow,
  roleLine1,
  onChangeRoleLine1,
  roleLine2,
  onChangeRoleLine2,
  signature,
  onChangeSignature,
  portraitUrl,
  onChangePortraitUrl,
  onReset,
}: ThemeDrawerProps) {
  const [open, setOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onChangePortraitUrl(objectUrl);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open theme customizer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0e1525]/85 px-4 py-2 text-xs font-medium text-white shadow-2xl backdrop-blur-md transition hover:border-white/35 hover:bg-[#152038]"
        >
          <Palette size={14} className="text-[var(--accent-sky)]" />
          <span>Customize theme</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Theme preview customizer"
          className="w-[330px] rounded-2xl border border-white/15 bg-[#0d1424]/95 p-5 text-white shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Palette size={15} className="text-[var(--accent-sky)]" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                Theme Preview
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme customizer"
              className="rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          {/* Color presets */}
          <div className="mb-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Palette
            </p>
            <div className="grid grid-cols-2 gap-2">
              {THEME_PRESETS.map((preset) => {
                const active = preset.id === activePaletteId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectPalette(preset)}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] transition ${
                      active
                        ? 'border-white/70 bg-white/10 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <span className="flex shrink-0 overflow-hidden rounded-full border border-white/20">
                      <span className="h-3 w-3" style={{ backgroundColor: preset.heroBg }} />
                      <span className="h-3 w-3" style={{ backgroundColor: preset.aboutBg }} />
                    </span>
                    <span className="truncate">{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portrait upload preview */}
          <div className="mb-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Portrait Cutout (PNG)
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-dashed border-white/25 bg-white/[0.04] px-3 py-2 text-[11px] text-slate-200 transition hover:border-[var(--accent-sky)] hover:bg-white/[0.08]"
              >
                <Upload size={13} />
                <span>{portraitUrl ? 'Replace photo' : 'Upload photo'}</span>
              </button>
              {portraitUrl && (
                <button
                  type="button"
                  onClick={() => onChangePortraitUrl('')}
                  className="rounded-lg border border-white/15 px-2.5 py-2 text-[11px] text-slate-300 transition hover:bg-white/10"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Live text fields */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                  Logo
                </span>
                <input
                  value={brandWordmark}
                  onChange={(e) => onChangeWordmark(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[var(--accent-sky)]"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                  Signature
                </span>
                <input
                  value={signature}
                  onChange={(e) => onChangeSignature(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[var(--accent-sky)]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                Eyebrow
              </span>
              <input
                value={eyebrow}
                onChange={(e) => onChangeEyebrow(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[var(--accent-sky)]"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                  Headline 1
                </span>
                <input
                  value={roleLine1}
                  onChange={(e) => onChangeRoleLine1(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[var(--accent-sky)]"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                  Headline 2
                </span>
                <input
                  value={roleLine2}
                  onChange={(e) => onChangeRoleLine2(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[var(--accent-sky)]"
                />
              </label>
            </div>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] py-2 text-[11px] text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            <RotateCcw size={12} />
            <span>Reset defaults</span>
          </button>
        </div>
      )}
    </div>
  );
}
