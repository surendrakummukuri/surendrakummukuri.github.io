import { useEffect, useState } from 'react';
import { THEME_PRESETS, themeConfig, type ThemePalette } from './data/themeConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { ThemeDrawer } from './components/ThemeDrawer';
import {
  ProjectWorkspaceModal,
  type DemoProjectId,
} from './components/ProjectWorkspaceModal';

const resolveDefaultPortrait = () => {
  const configured = themeConfig.brand.portraitUrl;
  if (!configured) return '';
  if (configured.startsWith('http') || configured.startsWith('data:') || configured.startsWith('blob:')) {
    return configured;
  }
  const cleanPath = configured.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

const parseDemoFromHash = (): DemoProjectId | null => {
  const hash = window.location.hash;
  if (hash === '#demo/shopkart') return 'shopkart';
  if (hash === '#demo/pa-ai') return 'pa-ai';
  if (hash === '#demo/resume-builder') return 'resume-builder';
  return null;
};

export default function App() {
  const [palette, setPalette] = useState<ThemePalette>(THEME_PRESETS[0]);
  const [brandWordmark, setBrandWordmark] = useState(themeConfig.brand.wordmark);
  const [eyebrow, setEyebrow] = useState(themeConfig.brand.eyebrow);
  const [roleLine1, setRoleLine1] = useState(themeConfig.brand.roleLine1);
  const [roleLine2, setRoleLine2] = useState(themeConfig.brand.roleLine2);
  const [signature, setSignature] = useState(themeConfig.brand.signature);
  const [portraitUrl, setPortraitUrl] = useState(resolveDefaultPortrait);
  const [activeDemo, setActiveDemo] = useState<DemoProjectId | null>(parseDemoFromHash);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-hero', palette.heroBg);
    root.style.setProperty('--bg-about', palette.aboutBg);
    root.style.setProperty('--bg-about-deep', palette.aboutDeep);
    root.style.setProperty('--bg-arch', palette.archBg);
    root.style.setProperty('--accent-blue', palette.accentBlue);
  }, [palette]);

  useEffect(() => {
    const onHashChange = () => setActiveDemo(parseDemoFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openDemo = (id: DemoProjectId) => {
    setActiveDemo(id);
    window.history.replaceState(null, '', `#demo/${id}`);
  };

  const closeDemo = () => {
    setActiveDemo(null);
    if (window.location.hash.startsWith('#demo/')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  const handleReset = () => {
    setPalette(THEME_PRESETS[0]);
    setBrandWordmark(themeConfig.brand.wordmark);
    setEyebrow(themeConfig.brand.eyebrow);
    setRoleLine1(themeConfig.brand.roleLine1);
    setRoleLine2(themeConfig.brand.roleLine2);
    setSignature(themeConfig.brand.signature);
    setPortraitUrl(resolveDefaultPortrait());
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg-hero)] text-[var(--ink-light)]">
      <Navbar brandWordmark={brandWordmark} />

      <main>
        <HeroSection
          eyebrow={eyebrow}
          roleLine1={roleLine1}
          roleLine2={roleLine2}
          signature={signature}
          portraitUrl={portraitUrl}
        />

        <AboutSection portraitUrl={portraitUrl} brandName={signature} />

        <WorkSection />

        <ProjectsSection onLaunchDemo={openDemo} />

        <SkillsSection />

        <JourneySection />
      </main>

      <ContactSection brandWordmark={brandWordmark} signature={signature} />

      <ProjectWorkspaceModal
        activeProject={activeDemo}
        onSelectProject={openDemo}
        onClose={closeDemo}
      />

      <ThemeDrawer
        activePaletteId={palette.id}
        onSelectPalette={setPalette}
        brandWordmark={brandWordmark}
        onChangeWordmark={setBrandWordmark}
        eyebrow={eyebrow}
        onChangeEyebrow={setEyebrow}
        roleLine1={roleLine1}
        onChangeRoleLine1={setRoleLine1}
        roleLine2={roleLine2}
        onChangeRoleLine2={setRoleLine2}
        signature={signature}
        onChangeSignature={setSignature}
        portraitUrl={portraitUrl}
        onChangePortraitUrl={setPortraitUrl}
        onReset={handleReset}
      />
    </div>
  );
}
