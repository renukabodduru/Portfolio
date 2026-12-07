import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { DotMatrixSplitSphere, ProcessDeskIllustration } from './ui/ArchitecturalEffects';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    code: '(a)',
    title: 'Design',
    body: 'Using Illustrator and Canva, I explore typography, clean white-space hierarchy, and brand marks like Zenix and Novotech that feel timeless.',
  },
  {
    code: '(b)',
    title: 'Motion & Interaction',
    body: 'In Premiere Pro and After Effects—and with Motion & GSAP on the web—pacing, easing, and rhythm turn static layouts into memorable stories.',
  },
  {
    code: '(c)',
    title: 'Development',
    body: 'As a third-year Computer Science & Engineering student, I bridge visual craft with HTML5, CSS3, GitHub, VS Code, and modern interactive SaaS prototypes.',
  },
];

export default function AboutSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);
  const frameRef = useRef(null);
  const illusRef = useRef(null);
  const processBandRef = useRef(null);
  const blueBgRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-fade', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.fromTo(
        frameRef.current,
        { y: 36 },
        {
          y: -36,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        quoteRef.current,
        { y: 18 },
        {
          y: -22,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: quoteRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        illusRef.current,
        { y: 24 },
        {
          y: -22,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: illusRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );

      // Turn light blue gradient ONLY while slid into view; revert cleanly to white on leave
      gsap.set(blueBgRef.current, { opacity: 0 });
      ScrollTrigger.create({
        trigger: processBandRef.current,
        start: 'top 68%',
        end: 'bottom 32%',
        onEnter: () =>
          gsap.to(blueBgRef.current, {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: true,
          }),
        onEnterBack: () =>
          gsap.to(blueBgRef.current, {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: true,
          }),
        onLeave: () =>
          gsap.to(blueBgRef.current, {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            overwrite: true,
          }),
        onLeaveBack: () =>
          gsap.to(blueBgRef.current, {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            overwrite: true,
          }),
      });

      // Highlight active (a)-(d) step automatically while scrolling down
      const stepEls = processBandRef.current?.querySelectorAll('[data-process-step]');
      stepEls?.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 42%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const allSkills = SKILL_GROUPS.flatMap((g) => g.items);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative pt-16 sm:pt-24 lg:pt-28 pb-0 bg-[#F3F3F1] border-t border-slate-900/[0.1] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-10 space-y-16 sm:space-y-24 lg:space-y-28 pb-16 sm:pb-24">
        {/* Opening Statement + Parallaxed Monochrome Editorial Card (00:16 - 00:18 in video) */}
        <div className="relative">
          <p className="about-fade text-xl sm:text-3xl lg:text-[2.85rem] font-normal tracking-[-0.025em] leading-[1.2] text-[#141414] max-w-3xl relative z-10">
            <span className="inline-block w-6 sm:w-16 lg:w-24" />
            Currently pursuing {PROFILE.educationShort}, living at the intersection of{' '}
            <span className="font-editorial italic">code</span> and{' '}
            <span className="font-editorial italic">creativity</span>.
          </p>

          <div
            ref={frameRef}
            className="mt-8 sm:mt-14 ml-auto max-w-4xl bg-[#E7E7E4] border border-slate-900/[0.1] p-6 sm:p-10 lg:p-14 shadow-[0_28px_64px_-14px_rgba(20,20,20,0.22),0_10px_24px_-8px_rgba(20,20,20,0.10)] will-change-transform"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7A7A78]">
                  About {PROFILE.name}
                </p>
                <p className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-[#141414] mt-2 leading-tight">
                  Ideas into products &amp; visual stories.
                </p>
              </div>
              <div className="md:col-span-7 text-xs sm:text-sm text-[#3A3A38] leading-[1.85]">
                {PROFILE.bio}
              </div>
            </div>
          </div>
        </div>

        {/* Left 3D Dot-Matrix Cut Sphere | Right Mixed Sans + Italic Serif Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <DotMatrixSplitSphere />
          </div>

          <div ref={quoteRef} className="lg:col-span-7 text-center lg:text-left will-change-transform">
            <p className="about-fade text-xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.02em] leading-[1.28] text-[#141414]">
              Enthusiastic about crafting{' '}
              <span className="font-editorial italic">ideas</span>,{' '}
              <span className="font-editorial italic">visual elements</span>,{' '}
              <span className="font-editorial italic">motion</span> and{' '}
              <span className="font-editorial italic">interfaces</span> into memorable creations.
            </p>
          </div>
        </div>

      </div>

      {/* Full-Bleed Left Capabilities + Illustration | Right Interactive (a) (b) (c) Process */}
      <div
        ref={processBandRef}
        className="relative py-16 sm:py-24 lg:py-28 bg-white border-t border-slate-900/[0.1] overflow-hidden"
      >
        {/* Full-bleed scroll-activated light blue gradient background (fades back to white when left) */}
        <div
          ref={blueBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 bg-gradient-to-b from-[#EDF5FF] via-[#D8E9FF] to-[#EAF3FF]"
        >
          <div className="pointer-events-none absolute -bottom-20 right-1/4 h-72 w-96 rounded-full bg-[#C7E0FF]/75 blur-[95px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 lg:sticky lg:top-24">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#5B6B82]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                  <span>Core Capabilities</span>
                </div>
                <span className="rounded-full bg-white/80 border border-blue-200/80 px-2.5 py-0.5 text-[10px] font-mono text-[#1D4ED8]">
                  {PROCESS_STEPS[activeStep].code} {PROCESS_STEPS[activeStep].title}
                </span>
              </div>
              <p className="text-base sm:text-xl font-normal text-[#141414] leading-relaxed">
                {allSkills.join(', ')}.
              </p>
            </div>

            <div ref={illusRef} className="flex justify-center lg:justify-start will-change-transform">
              <ProcessDeskIllustration className="w-full max-w-[220px] sm:max-w-[260px] h-auto" />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-900/[0.08]">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <motion.div
                  key={step.code}
                  data-process-step={step.code}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActiveStep(idx);
                  }}
                  onClick={() => setActiveStep(idx)}
                  animate={{ x: isActive ? 5 : 0 }}
                  whileTap={{ scale: 0.992 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 26, mass: 0.95 }}
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className="about-fade relative py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-2xl grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 cursor-pointer select-none touch-manipulation"
                >
                  {isActive && (
                    <motion.span
                      layoutId="processActiveCard"
                      transition={{ type: 'spring', stiffness: 195, damping: 26, mass: 0.95 }}
                      className="absolute inset-0 rounded-2xl bg-white/80 backdrop-blur-md shadow-[0_12px_32px_-16px_rgba(29,78,216,0.22)] z-0"
                    />
                  )}
                  <div className="relative z-10 sm:col-span-4 flex items-baseline gap-2.5">
                    <span
                      className={`text-xs font-mono transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'text-[#2563EB] font-semibold' : 'text-[#7A7A78]'
                        }`}
                    >
                      {step.code}
                    </span>
                    <h3 className="text-lg font-medium text-[#141414]">{step.title}</h3>
                  </div>
                  <p className="relative z-10 sm:col-span-8 text-sm text-[#3A4352] leading-[1.8]">
                    {step.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
