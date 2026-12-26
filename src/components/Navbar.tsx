import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { themeConfig } from '../data/themeConfig';

interface NavbarProps {
  brandWordmark: string;
}

export function Navbar({ brandWordmark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [overLightSection, setOverLightSection] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const aboutEl = document.getElementById('about');
      const contactEl = document.getElementById('contact');
      const isOverEl = (el: HTMLElement | null) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 48 && rect.bottom >= 48;
      };
      setOverLightSection(isOverEl(aboutEl) || isOverEl(contactEl));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? overLightSection
            ? 'border-b border-[#0e1726]/10 bg-[#8fc0ef]/75 backdrop-blur-md'
            : 'border-b border-white/[0.08] bg-[#0b101c]/80 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Wordmark */}
        <a
          href="#top"
          className={`text-xl font-semibold tracking-tight transition-colors ${
            overLightSection ? 'text-[#0e1726]' : 'text-white'
          }`}
        >
          {brandWordmark}
          <span className="text-[var(--accent-blue)]">{themeConfig.brand.accentDot}</span>
        </a>

        {/* Centered Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {themeConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs font-normal tracking-wide transition-colors ${
                overLightSection
                  ? 'text-[#0e1726]/75 hover:text-[#0e1726]'
                  : 'text-slate-300/80 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right spacer for symmetrical optical centering */}
        <div className="hidden w-[72px] md:block" />

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition md:hidden ${
            overLightSection
              ? 'border-[#0e1726]/15 text-[#0e1726]'
              : 'border-white/15 text-white'
          }`}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`border-b px-6 pb-6 pt-2 md:hidden ${
            overLightSection
              ? 'border-[#0e1726]/10 bg-[#8fc0ef]/95 text-[#0e1726]'
              : 'border-white/10 bg-[#0b101c]/95 text-white'
          } backdrop-blur-xl`}
        >
          <div className="flex flex-col gap-4">
            {themeConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium opacity-85 transition hover:opacity-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
