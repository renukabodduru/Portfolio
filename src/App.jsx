import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CreativeStudio from './components/CreativeStudio';
import AboutSection from './components/AboutSection';
import DevelopmentStudio from './components/DevelopmentStudio';
import SkillsSection from './components/SkillsSection';
import TimelineSection from './components/TimelineSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StudioSaas from './pages/StudioSaas';
import { ScrollProgressBar, TransitionCurtain } from './components/ui/ArchitecturalEffects';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });

function normalizeRoute(pathname) {
  return pathname.startsWith('/studio') ? '/studio' : '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizeRoute(window.location.pathname));
  const [transition, setTransition] = useState(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return { active: false, label: '', instant: false };
    }
    const initialRoute =
      typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/';
    return {
      active: true,
      label: initialRoute === '/studio' ? 'Studio OS' : 'Renuka Bodduru',
      instant: true,
    };
  });

  useEffect(() => {
    if (!transition.instant || !transition.active) return undefined;
    const timer = setTimeout(() => {
      setTransition({ active: false, label: '', instant: false });
      setTimeout(() => ScrollTrigger.refresh(), 460);
    }, 960);
    return () => clearTimeout(timer);
  }, [transition.instant, transition.active]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route !== '/') return undefined;
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh);
    const timer = setTimeout(refresh, 400);
    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(timer);
    };
  }, [route]);

  const navigateWithCurtain = (label, onSwitch) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onSwitch();
      return;
    }
    setTransition({ active: true, label, instant: false });
    setTimeout(() => {
      onSwitch();
    }, 420);
    setTimeout(() => {
      setTransition({ active: false, label: '', instant: false });
    }, 940);
  };

  const navigateTo = (path, label = 'Studio OS') => {
    const next = normalizeRoute(path);
    if (next === route) return;
    navigateWithCurtain(label, () => {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  };

  const navigateToSection = (sectionId, label) => {
    if (route !== '/') {
      navigateWithCurtain(label, () => {
        window.history.pushState({}, '', '/');
        setRoute('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
        }, 50);
      });
      return;
    }

    navigateWithCurtain(label, () => {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 56;
          window.scrollTo({ top, behavior: 'instant' });
        }
      }
    });
  };

  const handleStripItem = (item) => {
    if (item.type === 'route') {
      navigateTo('/studio', item.label);
      return;
    }
    navigateToSection(item.id, item.label);
  };

  return (
    <MotionConfig reducedMotion="user">
      <TransitionCurtain transitionState={transition} />

      <AnimatePresence mode="wait">
        {route === '/studio' ? (
          <motion.div
            key="studio-saas"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <StudioSaas onNavigateHome={() => navigateTo('/', 'Portfolio')} />
          </motion.div>
        ) : (
          <motion.div
            key="portfolio-home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="min-h-screen bg-[#F3F3F1] text-[#141414] selection:bg-[#141414] selection:text-white"
          >
            <Navbar onNavigateSection={navigateToSection} />
            <ScrollProgressBar />
            <main>
              <Hero onNavigateItem={handleStripItem} />
              <AboutSection />
              <SkillsSection />
              <TimelineSection />
              <DevelopmentStudio />
              <CreativeStudio />
              <ContactSection onNavigateItem={handleStripItem} />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
