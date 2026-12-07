import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';
import {
  CreatorDeskIllustration,
  EditorialNavStrip,
} from './ui/ArchitecturalEffects';

gsap.registerPlugin(ScrollTrigger);

const STRIP_ITEMS = [
  { id: 'about', label: 'About', type: 'section' },
  { id: 'development', label: 'Development Studio', type: 'section' },
  { id: 'creative', label: 'Creative Studio', type: 'section' },
  { id: 'contact', label: 'Contact', type: 'section' },
];

export default function Hero({ onNavigateItem }) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const illusRef = useRef(null);
  const manifestoRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to(titleRef.current, {
        y: -36,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to(illusRef.current, {
        y: -55,
        scale: 1.03,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to(manifestoRef.current, {
        y: 24,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative pt-20 sm:pt-28 pb-10 sm:pb-14 overflow-hidden bg-[#F3F3F1]"
    >
      {/* Giant Full-Width Italic Editorial Serif Name (00:00 in video) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-10 pt-4 sm:pt-6 pb-6 sm:pb-12">
        <div ref={titleRef} className="hero-stagger text-center will-change-transform">
          <h1 className="font-editorial italic font-normal tracking-[-0.035em] leading-[0.94] text-[clamp(2.55rem,11.2vw,9.2rem)] text-[#141414] select-none">
            {PROFILE.name}
          </h1>
        </div>
      </div>

      {/* 4-Column Hairline Nav Strip with Solid Black Hover Ribbon */}
      <div className="hero-stagger relative z-10">
        <EditorialNavStrip items={STRIP_ITEMS} onNavigate={onNavigateItem} />
      </div>

      {/* Lower Hero Stage: Crosshair + Center Line-Art Illustration + Right Manifesto */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-10 pt-6 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          <div className="hidden lg:flex lg:col-span-2 items-center justify-between text-[#141414] font-mono text-base">
            <span>+</span>
          </div>

          <div
            ref={illusRef}
            className="hero-stagger lg:col-span-7 flex justify-center will-change-transform"
          >
            <CreatorDeskIllustration className="w-full max-w-[360px] sm:max-w-[490px] lg:max-w-[580px] h-auto" />
          </div>

          <div
            ref={manifestoRef}
            className="hero-stagger lg:col-span-3 space-y-4 text-center lg:text-right will-change-transform"
          >
            <div className="hidden lg:flex justify-end text-[#141414] font-mono text-base mb-4">
              <span>+</span>
            </div>
            <p className="mx-auto lg:mx-0 max-w-xs lg:max-w-none text-[10px] font-mono uppercase tracking-[0.14em] text-[#3A3A38] leading-relaxed">
              PASSIONATE ABOUT CREATING UNFORGETTABLE AND BEAUTIFUL DIGITAL EXPERIENCES.
            </p>
          </div>
        </div>

        <p className="hero-stagger text-center text-[10px] font-mono text-[#7A7A78] mt-8 sm:mt-12">
          Just a creator &amp; CSE student crafting from India.
        </p>
      </div>
    </section>
  );
}
