import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Asterisk } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({ onNavigateSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showBackToHome = scrolled || hovered;

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[#F3F3F1]/85 backdrop-blur-md">
      <nav
        aria-label="Primary header"
        className="mx-auto max-w-7xl px-4 sm:px-10 h-14 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 text-[11px]"
      >
        {/* Top-left: Spinning asterisk + availability */}
        <div className="flex items-center gap-2.5 text-[#141414] justify-self-start">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="inline-flex text-[#141414]"
          >
            <Asterisk className="h-4 w-4" />
          </motion.span>
          <span className="hidden sm:inline font-mono text-[10px] leading-tight max-w-[160px] text-[#555553]">
            Open for any collaborations and offers
          </span>
        </div>

        {/* Top-center: Brand Mark that smoothly reveals "Back to Home" on hover or scroll */}
        <motion.button
          type="button"
          aria-label="Back to Home"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          onClick={() => onNavigateSection?.('hero', 'Back to Home')}
          className="relative h-8 min-w-[120px] sm:min-w-[140px] flex items-center justify-center justify-self-center cursor-pointer focus:outline-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            {showBackToHome ? (
              <motion.span
                key="back-to-home"
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white/85 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[#141414] shadow-[0_6px_16px_-8px_rgba(20,20,20,0.2)] hover:bg-[#141414] hover:text-white hover:border-[#141414] transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <ArrowUp className="h-3 w-3" />
                <span>Back to Home</span>
              </motion.span>
            ) : (
              <motion.span
                key="brand-mark"
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="font-sans text-xs font-bold tracking-[0.14em] uppercase text-[#141414]"
              >
                RENUKA<sup className="text-[8px] ml-0.5">®</sup>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Top-right: Role */}
        <div className="flex items-center justify-self-end gap-4 font-mono text-[10px] text-[#555553]">
          <span className="hidden md:inline text-right">{PROFILE.educationShort}</span>
        </div>
      </nav>
    </header>
  );
}
