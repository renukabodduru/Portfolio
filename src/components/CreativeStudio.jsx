import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X, ArrowUpRight, Film, Sparkles, Shapes } from 'lucide-react';
import { CREATIVE_FILTERS, CREATIVE_PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function CategoryIcon({ category, className }) {
  if (category === 'logo') return <Sparkles className={className} />;
  if (category === 'motion') return <Shapes className={className} />;
  return <Film className={className} />;
}

export default function CreativeStudio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [failedThumbs, setFailedThumbs] = useState({});
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const titleWrapRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
    lastX: 0,
    velocity: 0,
  });
  const momentumTweenRef = useRef(null);

  const visibleProjects =
    activeFilter === 'all'
      ? CREATIVE_PROJECTS
      : CREATIVE_PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleWrapRef.current,
        { y: 24 },
        {
          y: -20,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        trackRef.current,
        { y: 28 },
        {
          y: -14,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const updateFilmstripDepth = () => {
    const track = trackRef.current;
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const trackRect = track.getBoundingClientRect();
    const cards = track.querySelectorAll('[data-film-card="true"]');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const trackCenter = trackRect.left + trackRect.width / 2;
      const dist = (center - trackCenter) / Math.max(1, trackRect.width * 0.65);
      const abs = Math.min(1.2, Math.abs(dist));
      gsap.set(card, {
        scale: 1 - abs * 0.045,
        y: abs * 8,
        opacity: 1 - abs * 0.18,
      });
    });
  };

  useEffect(() => {
    updateFilmstripDepth();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener('scroll', updateFilmstripDepth, { passive: true });
    window.addEventListener('resize', updateFilmstripDepth, { passive: true });
    return () => {
      track.removeEventListener('scroll', updateFilmstripDepth);
      window.removeEventListener('resize', updateFilmstripDepth);
      momentumTweenRef.current?.kill();
    };
  }, [visibleProjects.length]);

  const onMouseDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    momentumTweenRef.current?.kill();
    const x = e.pageX - track.offsetLeft;
    dragStateRef.current = {
      active: true,
      startX: x,
      lastX: x,
      scrollLeft: track.scrollLeft,
      moved: false,
      velocity: 0,
    };
    setIsDragging(true);
  };

  const onMouseMove = (e) => {
    if (!dragStateRef.current.active || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const delta = x - dragStateRef.current.lastX;
    dragStateRef.current.velocity = delta;
    dragStateRef.current.lastX = x;
    const walk = (x - dragStateRef.current.startX) * 1.35;
    if (Math.abs(walk) > 6) dragStateRef.current.moved = true;
    trackRef.current.scrollLeft = dragStateRef.current.scrollLeft - walk;
    updateFilmstripDepth();
  };

  const stopDrag = () => {
    const track = trackRef.current;
    const wasActive = dragStateRef.current.active;
    const velocity = dragStateRef.current.velocity;
    dragStateRef.current.active = false;
    setIsDragging(false);

    if (wasActive && track && Math.abs(velocity) > 1.5) {
      const target = Math.max(
        0,
        Math.min(track.scrollWidth - track.clientWidth, track.scrollLeft - velocity * 14)
      );
      const proxy = { left: track.scrollLeft };
      momentumTweenRef.current = gsap.to(proxy, {
        left: target,
        duration: 0.75,
        ease: 'power3.out',
        onUpdate: () => {
          track.scrollLeft = proxy.left;
          updateFilmstripDepth();
        },
      });
    }
  };

  return (
    <section
      id="creative"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-28 bg-[#F3F3F1] border-t border-slate-900/[0.1] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-10">
        {/* Top Row: Left Meta | Dynamic Center Serif Title | Right Instruction (00:08 - 00:12) */}
        <div
          ref={titleWrapRef}
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 py-4 sm:py-8 will-change-transform"
        >
          <div className="lg:col-span-3 text-[10px] font-mono uppercase tracking-[0.14em] text-[#7A7A78] leading-relaxed text-center lg:text-left">
            <p>SELECTED WORKS</p>
            <p className="text-[#141414]">07 PUBLISHED CREATIONS</p>
          </div>

          <div className="lg:col-span-6 text-center min-h-[72px] sm:min-h-[82px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {hoveredProject ? (
                <motion.div
                  key={hoveredProject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-editorial italic text-2xl sm:text-4xl lg:text-5xl text-[#141414] leading-tight">
                    {hoveredProject.title}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#7A7A78] mt-1">
                    {hoveredProject.categoryLabel} · {hoveredProject.format}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="default-myworks"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.03em] text-[#141414]">
                    <span className="font-editorial italic font-normal mr-1.5">Creative</span>Studio
                  </h2>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-3 text-center lg:text-right text-[10px] font-mono uppercase tracking-[0.14em] text-[#7A7A78] leading-relaxed">
            <p className="hidden sm:block">HOLD AND DRAG</p>
            <p className="sm:hidden">SWIPE CARDS</p>
            <p className="text-[#141414]">TO DISCOVER</p>
          </div>
        </div>

        {/* Hairline Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 border-y border-slate-900/[0.1] mb-10 text-xs">
          <div
            role="tablist"
            aria-label="Filter creative works"
            className="inline-flex flex-wrap items-center gap-4"
          >
            {CREATIVE_FILTERS.map((filter, idx) => {
              const active = activeFilter === filter.id;
              return (
                <motion.button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setHoveredProject(null);
                  }}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className={`relative pb-1 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    active
                      ? 'text-[#141414] font-semibold'
                      : 'text-[#7A7A78] hover:text-[#141414]'
                  }`}
                >
                  <span className="font-mono text-[10px] mr-1.5">0{idx + 1}</span>
                  <span>{filter.label}</span>
                  {active && (
                    <motion.span
                      layoutId="creativeFilterUnderline"
                      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#141414]"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A7A78]">
            {visibleProjects.length} ITEMS
          </span>
        </div>
      </div>

      {/* Hold-and-Drag Horizontal Timeline Filmstrip (00:08 - 00:13 in video) */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={`relative flex items-end gap-4 overflow-x-auto snap-x snap-mandatory sm:snap-none px-4 sm:px-10 pb-8 pt-6 no-scrollbar select-none touch-pan-x will-change-transform ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {visibleProjects.map((project, idx) => {
          const thumbUrl = `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`;
          const thumbFailed = Boolean(failedThumbs[project.id]);
          const num = String(idx + 1).padStart(2, '0');

          return (
            <motion.div
              key={project.id}
              data-film-card="true"
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ y: -7 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="shrink-0 w-[76vw] max-w-[270px] sm:w-[270px] snap-start group"
            >
              {/* Timeline marker above frame (matching 2021 / 2020 / 2019 markers in video) */}
              <div className="flex items-center justify-between text-[10px] font-mono text-[#7A7A78] border-b border-slate-900/[0.12] pb-2 mb-3">
                <span className="text-[#141414] font-medium">{num}</span>
                <span className="uppercase">{project.categoryLabel}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!dragStateRef.current.moved) setSelectedVideo(project);
                }}
                aria-label={`Watch ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5E5E2] border border-slate-900/[0.1] cursor-pointer block transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[0_18px_36px_-18px_rgba(20,20,20,0.28)]"
              >
                {!thumbFailed ? (
                  <img
                    src={thumbUrl}
                    alt={project.title}
                    loading="lazy"
                    draggable={false}
                    onError={() =>
                      setFailedThumbs((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-[#E5E5E2]">
                    <CategoryIcon
                      category={project.category}
                      className="h-10 w-10 text-[#141414]/45"
                    />
                  </div>
                )}

                <div className="absolute inset-0 bg-black/15 sm:bg-black/5 group-hover:bg-black/25 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141414] shadow-md transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:scale-90 sm:group-hover:scale-100">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </span>
                </div>
              </button>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#141414] truncate">{project.title}</p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${project.title} on YouTube`}
                  className="text-[#7A7A78] hover:text-[#141414] transition-colors shrink-0"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Inline Video Lightbox Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 250, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F3F3F1] border border-slate-900/[0.15] shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-900/[0.1] gap-3">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#7A7A78]">
                    {selectedVideo.categoryLabel} · {selectedVideo.format}
                  </p>
                  <h3 className="text-base sm:text-lg font-medium text-[#141414]">
                    {selectedVideo.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  whileHover={{ rotate: 90, scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  aria-label="Close video player"
                  className="h-9 w-9 border border-slate-900/[0.15] flex items-center justify-center text-[#141414] hover:bg-white transition-colors duration-250 cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  title={selectedVideo.title}
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="px-6 py-4 bg-white flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#555553] max-w-xl">
                  {selectedVideo.description}
                </p>
                <motion.a
                  href={selectedVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="inline-flex items-center gap-1.5 bg-[#141414] px-4 py-2 text-xs font-mono text-white hover:bg-black transition-colors duration-250"
                >
                  <span>OPEN ON YOUTUBE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
