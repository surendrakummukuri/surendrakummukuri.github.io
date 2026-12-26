import { useState } from 'react';
import { ArrowRight, Check, Copy, Phone } from 'lucide-react';
import { themeConfig } from '../data/themeConfig';

interface ContactSectionProps {
  brandWordmark: string;
  signature: string;
}

export function ContactSection({ brandWordmark, signature }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(themeConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="about-sky-surface relative w-full overflow-hidden py-24 text-[#0e1726] sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#173053]/80">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--bg-arch)' }}
            />
            {themeConfig.contact.eyebrow}
          </p>

          <h2 className="font-serif text-[2.9rem] leading-[1.0] tracking-[-0.02em] text-[#0e1726] sm:text-[4.25rem] lg:text-[5rem]">
            {themeConfig.contact.headlinePrefix}
            <span className="italic text-white">
              {themeConfig.contact.headlineHighlight}
            </span>
            {themeConfig.contact.headlineSuffix}
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#183152]/85 sm:text-[15px]">
            {themeConfig.contact.subcopy}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${themeConfig.contact.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#0e1726] py-1.5 pl-6 pr-1.5 text-xs font-medium text-white shadow-lg transition hover:bg-[#1a2942] sm:text-sm"
            >
              <span>{themeConfig.contact.email}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0e1726] transition-transform group-hover:translate-x-0.5">
                <ArrowRight size={15} />
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-[#0e1726]/20 bg-white/40 px-4 py-2.5 text-xs font-medium text-[#0e1726] backdrop-blur-sm transition hover:bg-white/70"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy email'}</span>
            </button>

            <a
              href={`tel:${themeConfig.contact.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#0e1726]/20 bg-white/40 px-4 py-2.5 text-xs font-medium text-[#0e1726] backdrop-blur-sm transition hover:bg-white/70"
            >
              <Phone size={13} />
              <span>{themeConfig.contact.phone}</span>
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-[#0e1726]/15 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold tracking-tight text-[#0e1726]">
              {brandWordmark}
              <span style={{ color: 'var(--bg-arch)' }}>.</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#173053]/65">
              {themeConfig.contact.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {themeConfig.contact.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-[#0e1726]/75 transition hover:text-[#0e1726]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <p className="font-script text-2xl text-[#0e1726]/85">{signature}</p>
        </div>
      </div>
    </footer>
  );
}
