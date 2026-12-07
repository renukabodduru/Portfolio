import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { DEV_STUDIO_TRACKS, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function DevelopmentStudio() {
  const [hoveredId, setHoveredId] = useState(null);
  const ref = useRef(null);
  const githubUrl = PROFILE.socials.find((s) => s.label === 'GitHub')?.href;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.dev-row-anim', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="development"
      ref={ref}
      className="py-16 sm:py-24 bg-[#F3F3F1] border-t border-slate-900/[0.1] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#7A7A78]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
              <span>Development Studio</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-normal tracking-[-0.025em] text-[#141414]">
              Builds &amp; <span className="font-editorial italic">explorations</span>
            </h2>
          </div>

          {githubUrl && (
            <motion.a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 2, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="group inline-flex items-center gap-1.5 text-[11px] font-mono text-[#141414] hover:opacity-70 transition-opacity duration-300"
            >
              <span>GITHUB @RENUKABODDURU</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          )}
        </div>

        {/* Hairline Tabular Index with smooth gliding black highlight */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setHoveredId(null);
          }}
          className="divide-y divide-slate-900/[0.1] border-y border-slate-900/[0.1]"
        >
          {DEV_STUDIO_TRACKS.map((track) => {
            const isHovered = hoveredId === track.id;
            return (
              <motion.div
                key={track.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredId(track.id);
                }}
                onClick={() => setHoveredId((prev) => (prev === track.id ? null : track.id))}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                style={{ WebkitTapHighlightColor: 'transparent' }}
                className="dev-row-anim relative py-5 px-2.5 sm:px-3 -mx-2.5 sm:-mx-3 grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-2 sm:gap-3 cursor-pointer select-none touch-manipulation"
              >
                {isHovered && (
                  <motion.span
                    layoutId="devRowHighlight"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      layout: { type: 'spring', stiffness: 185, damping: 26, mass: 0.95 },
                      opacity: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="absolute inset-0 bg-[#141414] z-0"
                  />
                )}
                <motion.div
                  animate={{ x: isHovered ? 4 : 0 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  className={`relative z-10 md:col-span-4 text-sm sm:text-base font-medium transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isHovered ? 'text-white' : 'text-[#141414]'
                  }`}
                >
                  {track.title}
                </motion.div>
                <div
                  className={`relative z-10 md:col-span-6 text-xs sm:text-sm transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isHovered ? 'text-white/85' : 'text-[#555553]'
                  }`}
                >
                  {track.description}
                </div>
                <div
                  className={`relative z-10 md:col-span-2 md:text-right text-[11px] font-mono transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isHovered ? 'text-white/80' : 'text-[#7A7A78]'
                  }`}
                >
                  {track.status}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
