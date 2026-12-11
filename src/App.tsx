import { useEffect, useState } from 'react';
import { ALL_SECTION_ITEMS } from './data/portfolioData';
import { parseInitialIntroPreference } from './utils/portfolioHelpers';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Publications from './components/Publications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return !parseInitialIntroPreference(window.location.search, prefersReduced);
  });
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const sectionIds = ALL_SECTION_ITEMS.map((item) => item.id);
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      const anchorY = window.innerHeight * 0.35;
      let current = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      data-state={loaderVisible ? 'loading' : 'ready'}
      className="relative min-h-screen bg-[#05070d] text-slate-100"
    >
      <Loader visible={loaderVisible} onComplete={() => setLoaderVisible(false)} />
      <ParticleBackground reducedMotion={reducedMotion} />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero reducedMotion={reducedMotion} onViewResume={() => setResumeOpen(true)} />
        <About reducedMotion={reducedMotion} />
        <Skills reducedMotion={reducedMotion} />
        <Experience reducedMotion={reducedMotion} />
        <Projects reducedMotion={reducedMotion} />
        <Education reducedMotion={reducedMotion} />
        <Certifications reducedMotion={reducedMotion} />
        <Publications reducedMotion={reducedMotion} />
        <Achievements reducedMotion={reducedMotion} />
        <Contact reducedMotion={reducedMotion} />
      </main>

      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
