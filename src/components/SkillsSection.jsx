import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Side-by-side Core Technologies & Creative Tools inside a light orange gradient
 * with smooth spring orange row highlights and scroll choreography.
 */
export default function SkillsSection() {
  const [hoveredTool, setHoveredTool] = useState(null);
  const ref = useRef(null);
  const stackRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.skill-row-anim', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.fromTo(
        stackRef.current,
        { y: 24 },
        {
          y: -22,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#FFF7ED] via-[#FFEDD5] to-[#FFF7ED] border-t border-slate-900/[0.1] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-96 rounded-full bg-[#FED7AA]/55 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-10 space-y-8 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#7A7A78] flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span>Core Stack &amp; Tools</span>
          </div>
          <p className="text-[11px] font-mono text-[#7A7A78]">And always learning.</p>
        </div>

        {/* Side-by-side Core Technologies & Creative Tools */}
        <div
          ref={stackRef}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setHoveredTool(null);
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-start will-change-transform"
        >
          {SKILL_GROUPS.map((group, gIdx) => (
            <div key={group.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#7A7A78]">
                <span className="text-[#141414] font-medium">
                  0{gIdx + 1} · {group.title}
                </span>
                <span>{group.subtitle}</span>
              </div>

              <ul className="divide-y divide-slate-900/[0.08] border-y border-slate-900/[0.08]">
                {group.items.map((toolName, itemIdx) => {
                  const num = String(itemIdx + 1).padStart(2, '0');
                  const key = `${group.id}-${toolName}`;
                  const isHovered = hoveredTool === key;

                  return (
                    <motion.li
                      key={key}
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') setHoveredTool(key);
                      }}
                      onClick={() => setHoveredTool((prev) => (prev === key ? null : key))}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                      style={{ WebkitTapHighlightColor: 'transparent' }}
                      className="skill-row-anim relative px-2.5 sm:px-3 -mx-2.5 sm:-mx-3 py-3 sm:py-3.5 grid grid-cols-12 items-center gap-2 cursor-pointer select-none touch-manipulation"
                    >
                      {isHovered && (
                        <motion.span
                          layoutId="skillRowHighlight"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            layout: { type: 'spring', stiffness: 185, damping: 26, mass: 0.95 },
                            opacity: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                          }}
                          className="absolute inset-0 bg-[#F97316] z-0"
                        />
                      )}

                      <motion.span
                        animate={{ x: isHovered ? 4 : 0 }}
                        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                        className={`relative z-10 col-span-9 text-xl sm:text-2xl xl:text-[2.25rem] tracking-[-0.025em] leading-[1.15] transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          itemIdx % 2 === 1 ? 'font-editorial italic' : 'font-normal'
                        } ${isHovered ? 'text-white' : 'text-[#141414]'}`}
                      >
                        {toolName}
                      </motion.span>

                      <span
                        className={`relative z-10 col-span-3 flex items-center justify-end gap-1.5 font-mono text-[11px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isHovered ? 'opacity-95 text-white' : 'opacity-45 text-[#7A7A78]'
                        }`}
                      >
                        <span>{num}</span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isHovered ? 'translate-x-0.5 -translate-y-0.5' : ''
                          }`}
                        />
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
