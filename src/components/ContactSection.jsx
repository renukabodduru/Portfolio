import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { CreatorDeskIllustration, EditorialNavStrip } from './ui/ArchitecturalEffects';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_ITEMS = [
  { id: 'about', label: 'About', type: 'section' },
  { id: 'development', label: 'Development Studio', type: 'section' },
  { id: 'creative', label: 'Creative Studio', type: 'section' },
  { id: 'hero', label: 'Top', type: 'section' },
];

/**
 * Exact dark #141414 "Say Hello" outro from the video (00:39 - 00:41).
 */
export default function ContactSection({ onNavigateItem }) {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);
  const illusRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        illusRef.current,
        { y: 26 },
        {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative pt-16 sm:pt-24 lg:pt-28 bg-[#141414] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8 pb-16 sm:pb-20 text-center">
        <div ref={illusRef} className="flex justify-center mb-6 will-change-transform">
          <CreatorDeskIllustration inverted className="w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[460px] h-auto" />
        </div>

        <p className="text-[11px] font-mono text-white/55 mb-2">Don&apos;t be shy</p>
        <h2 className="font-editorial italic font-normal text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
          Say Hello
        </h2>

        <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
          <motion.a
            href={`mailto:${PROFILE.email}`}
            whileHover={{ y: -3, scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 sm:px-6 py-3 text-xs sm:text-sm font-medium text-[#141414] hover:bg-white/90 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] max-w-full"
          >
            <Mail className="h-4 w-4 shrink-0" />
            <span className="truncate">{PROFILE.email}</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={{ y: -3, scale: 1.015 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-5 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-white/70" />
                <span>Copy email</span>
              </>
            )}
          </motion.button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-5">
          {PROFILE.socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="group inline-flex items-center gap-1 text-xs font-mono text-white/60 hover:text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <span>{s.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          ))}
        </div>
      </div>

      {onNavigateItem && (
        <EditorialNavStrip dark items={FOOTER_ITEMS} onNavigate={onNavigateItem} />
      )}
    </section>
  );
}
