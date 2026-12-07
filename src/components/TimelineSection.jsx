import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_ENTRIES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function TimelineSection() {
  const [hoveredId, setHoveredId] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.idx-row', {
        y: 18,
        opacity: 0,
        duration: 0.75,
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
      id="timeline"
      ref={ref}
      className="py-16 sm:py-24 lg:py-28 bg-[#F3F3F1] border-t border-black/[0.08] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#6B6B67]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
              <span>Journey &amp; Focus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-normal text-[#141414]">
              Education &amp;{' '}
              <span className="font-editorial italic">Current Focus</span>
            </h2>
          </div>

          <div
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setHoveredId(null);
            }}
            className="lg:col-span-8 divide-y divide-black/[0.08] border-y border-black/[0.08]"
          >
            {TIMELINE_ENTRIES.map((entry) => {
              const isHovered = hoveredId === entry.id;

              return (
                <motion.div
                  key={entry.id}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setHoveredId(entry.id);
                  }}
                  onClick={() => setHoveredId((prev) => (prev === entry.id ? null : entry.id))}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className="idx-row relative py-5 px-2.5 sm:px-4 -mx-2.5 sm:-mx-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 items-start sm:items-center text-xs sm:text-sm cursor-pointer select-none touch-manipulation"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="timelineRowHighlight"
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
                    className="relative z-10 sm:col-span-5 space-y-1.5"
                  >
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-mono transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered
                          ? 'bg-white/10 border-white/20 text-white'
                          : 'bg-black/[0.04] border-black/[0.08] text-[#555551]'
                      }`}
                    >
                      {entry.badge}
                    </span>
                    <p
                      className={`font-medium transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered ? 'text-white' : 'text-[#141414]'
                      }`}
                    >
                      {entry.title}
                    </p>
                  </motion.div>

                  <span
                    className={`relative z-10 sm:col-span-5 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? 'text-white/80' : 'text-[#555551]'
                    }`}
                  >
                    {entry.description}
                  </span>

                  <span
                    className={`relative z-10 sm:col-span-2 sm:text-right font-mono text-[11px] transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? 'text-white/75' : 'text-[#6B6B67]'
                    }`}
                  >
                    {entry.period}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
