import { useEffect, useState } from 'react';
import { themeConfig } from './data/themeConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import {
  ProjectWorkspaceModal,
  type DemoProjectId,
} from './components/ProjectWorkspaceModal';

const resolveDefaultPortrait = () => {
  const configured = themeConfig.brand.portraitUrl;
  if (!configured) return '';
  if (
    configured.startsWith('http') ||
    configured.startsWith('data:') ||
    configured.startsWith('blob:')
  ) {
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
  const [activeDemo, setActiveDemo] = useState<DemoProjectId | null>(parseDemoFromHash);
  const portraitUrl = resolveDefaultPortrait();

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

  return (
    <div className="min-h-screen w-full bg-[var(--bg-hero)] text-[var(--ink-light)]">
      <Navbar brandWordmark={themeConfig.brand.wordmark} />

      <main>
        <HeroSection
          eyebrow={themeConfig.brand.eyebrow}
          roleLine1={themeConfig.brand.roleLine1}
          roleLine2={themeConfig.brand.roleLine2}
          signature={themeConfig.brand.signature}
          portraitUrl={portraitUrl}
        />

        <AboutSection portraitUrl={portraitUrl} brandName={themeConfig.brand.signature} />

        <WorkSection />

        <ProjectsSection onLaunchDemo={openDemo} />

        <SkillsSection />

        <JourneySection />
      </main>

      <ContactSection
        brandWordmark={themeConfig.brand.wordmark}
        signature={themeConfig.brand.signature}
      />

      <ProjectWorkspaceModal
        activeProject={activeDemo}
        onSelectProject={openDemo}
        onClose={closeDemo}
      />
    </div>
  );
}
