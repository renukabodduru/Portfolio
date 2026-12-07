import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#141414] pointer-events-none"
    />
  );
}

const BINARY_SEED = [
  1, 0, 1, 0,
  0, 1, 1, 0,
  1, 1, 0, 1,
  0, 1, 0, 1,
];

function BinaryGridLoader({ percent }) {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPulse((n) => (n + 1) % BINARY_SEED.length);
    }, 90);
    return () => clearInterval(id);
  }, []);

  const totalCells = BINARY_SEED.length;
  const filledCount = Math.min(totalCells, Math.round((percent / 100) * totalCells));

  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-4 gap-[3px] p-1.5 rounded-xl border border-white/15 bg-white/[0.04]"
    >
      {BINARY_SEED.map((seedBit, idx) => {
        const isFilled = idx < filledCount;
        const isFrontier = idx === filledCount - 1 && percent < 100;
        const bit = isFrontier ? (pulse % 2) : (seedBit ^ (percent < 100 && idx === pulse ? 1 : 0));

        return (
          <div
            key={idx}
            className={`w-3.5 h-3.5 flex items-center justify-center rounded-[4px] border font-mono text-[9px] leading-none transition-all duration-150 ${
              isFilled
                ? bit === 1
                  ? 'bg-white/[0.18] border-white/35 text-white font-semibold scale-100'
                  : 'bg-white/[0.06] border-white/15 text-white/75 scale-100'
                : 'bg-white/[0.015] border-white/[0.06] text-white/15 scale-90'
            }`}
          >
            {isFilled ? bit : '·'}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Full-screen transition curtain with centered editorial serif label,
 * compact 4x4 binary grid loading icon filling with 0 and 1, and percentage counter.
 */
export function TransitionCurtain({ transitionState }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!transitionState.active) {
      setPercent(0);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const duration = transitionState.instant ? 850 : 620;
    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / duration) * 100));
      setPercent(p);
      if (p < 100) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [transitionState.active, transitionState.label, transitionState.instant]);

  return (
    <AnimatePresence>
      {transitionState.active && (
        <motion.div
          initial={transitionState.instant ? { y: '0%' } : { y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#111111] flex flex-col items-center justify-center px-6 text-center text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <BinaryGridLoader percent={percent} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-5xl sm:text-7xl text-white tracking-tight"
          >
            {transitionState.label}
          </motion.p>
          <p className="mt-4 text-[11px] font-mono tracking-[0.16em] text-white/45">
            Loading — {percent}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Exact signature 4-column nav strip with the solid #141414 hover ribbon and giant ghosted watermark (00:00 - 00:04).
 */
export function EditorialNavStrip({ onNavigate, items, dark = false }) {
  const [hoveredLabel, setHoveredLabel] = useState('');
  const isRibbonActive = Boolean(hoveredLabel) && !dark;

  return (
    <div
      onMouseLeave={() => setHoveredLabel('')}
      className={`relative border-y transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${dark
        ? 'border-white/15 bg-transparent text-white'
        : isRibbonActive
          ? 'border-[#141414] bg-[#141414] text-white'
          : 'border-slate-900/[0.12] bg-transparent text-[#141414]'
        }`}
    >
      {/* Giant ghosted hover watermark spanning inside the black ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <AnimatePresence mode="wait">
          {hoveredLabel && (
            <motion.span
              key={hoveredLabel}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: dark ? 0.08 : 0.14, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans font-medium tracking-[-0.04em] text-[2.5rem] sm:text-[4.5rem] lg:text-[5.75rem] leading-none text-white whitespace-nowrap"
            >
              {hoveredLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-10 py-3.5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 items-center gap-3 text-xs">
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onMouseEnter={() => setHoveredLabel(item.label)}
            onClick={() => onNavigate(item)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="group text-left py-1.5 min-h-[40px] cursor-pointer"
          >
            <span
              className={`block text-[10px] font-mono transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${dark || isRibbonActive ? 'text-white/50 group-hover:text-white' : 'text-[#7A7A78]'
                }`}
            >
              0{idx + 1}
            </span>
            <span
              className={`text-xs sm:text-[13px] font-medium transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${dark || isRibbonActive ? 'text-white' : 'text-[#141414]'
                }`}
            >
              {item.label}
            </span>
          </motion.button>
        ))}

        <div
          className={`hidden md:block text-right font-mono text-[11px] transition-colors ${dark || isRibbonActive ? 'text-white/55' : 'text-[#7A7A78]'
            }`}
        >
          ©{new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}

const HUB_X = 280;
const HUB_Y = 156;

const STUDIO_NETWORK_NODES = Array.from({ length: 16 }, (_, i) => {
  const angle = ((i * 22.5 + 11.25) * Math.PI) / 180;
  const isOuter = i % 2 === 0;
  const rx = isOuter ? 248 : 206;
  const ry = isOuter ? 138 : 118;
  return {
    id: i,
    x: Number((HUB_X + Math.cos(angle) * rx).toFixed(1)),
    y: Number((HUB_Y + Math.sin(angle) * ry).toFixed(1)),
    delay: (i * 0.22) % 3.2,
    r: isOuter ? 3.5 : 2.6,
  };
});

const STUDIO_BG_DOTS = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 13 }, (__, col) => ({
    id: `${row}-${col}`,
    x: 28 + col * 42,
    y: 22 + row * 46,
  }))
).flat();

/**
 * Refined monochrome editorial creative studio desk line-art illustration
 * (code brackets + video motion timeline + studio desk + floating keyframe diamond)
 * inside a full-stage interactive dot-matrix & radial node constellation.
 * Supports both light (#F3F3F1) Hero and dark (#141414) Say Hello outro.
 */
export function CreatorDeskIllustration({ className = '', inverted = false }) {
  const svgRef = useRef(null);
  const dotRefs = useRef([]);
  const spokeRefs = useRef([]);
  const nodeRefs = useRef([]);
  const haloRefs = useRef([]);
  const cursorLinkRefs = useRef([]);
  const cursorReticleRef = useRef(null);
  const deskGroupRef = useRef(null);
  const pointerRef = useRef({ active: false, tx: HUB_X, ty: HUB_Y, sx: HUB_X, sy: HUB_Y, strength: 0 });

  const stroke = inverted ? '#FFFFFF' : '#141414';
  const muted = inverted ? 'rgba(255,255,255,0.45)' : 'rgba(20,20,20,0.38)';
  const fillBg = inverted ? '#141414' : '#F3F3F1';
  const cardBg = inverted ? '#1E1E1E' : '#FFFFFF';
  const gridDotRgb = inverted ? '255,255,255' : '20,20,20';

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let rafId;
    const tick = () => {
      const p = pointerRef.current;
      p.sx += (p.tx - p.sx) * 0.1;
      p.sy += (p.ty - p.sy) * 0.1;
      p.strength += ((p.active ? 1 : 0) - p.strength) * 0.08;

      const s = p.strength;

      // 1. Background grid dots: ripple and expand around cursor
      for (let i = 0; i < STUDIO_BG_DOTS.length; i++) {
        const el = dotRefs.current[i];
        if (!el) continue;
        const dot = STUDIO_BG_DOTS[i];
        let cx = dot.x;
        let cy = dot.y;
        let r = 1.1;
        let op = 0.16;

        if (s > 0.01) {
          const dx = dot.x - p.sx;
          const dy = dot.y - p.sy;
          const dist = Math.hypot(dx, dy);
          const radius = 125;
          if (dist < radius && dist > 0.001) {
            const f = Math.pow(1 - dist / radius, 1.7) * s;
            cx += (dx / dist) * f * 10;
            cy += (dy / dist) * f * 10;
            r += f * 1.9;
            op += f * 0.52;
          }
        }
        el.setAttribute('cx', cx.toFixed(1));
        el.setAttribute('cy', cy.toFixed(1));
        el.setAttribute('r', r.toFixed(2));
        el.setAttribute('opacity', op.toFixed(2));
      }

      // 2. Radial perimeter nodes & spokes: magnetic pull + glow + nearest 3 tracking
      const nearest = [];
      for (let i = 0; i < STUDIO_NETWORK_NODES.length; i++) {
        const node = STUDIO_NETWORK_NODES[i];
        const dx = p.sx - node.x;
        const dy = p.sy - node.y;
        const dist = Math.hypot(dx, dy);
        let nx = node.x;
        let ny = node.y;
        let r = node.r;
        let haloR = 0;
        let haloOp = 0;
        let spokeOp = 0.2;
        let spokeW = 0.95;

        if (s > 0.01) {
          const influence = 150;
          if (dist < influence && dist > 0.001) {
            const f = Math.pow(1 - dist / influence, 1.6) * s;
            nx += (dx / dist) * f * 14;
            ny += (dy / dist) * f * 14;
            r += f * 3.1;
            haloR = r + 5.5;
            haloOp = f * 0.55;
            spokeOp += f * 0.55;
            spokeW += f * 0.8;
          }
          nearest.push({ i, dist, nx, ny });
        }

        const spokeEl = spokeRefs.current[i];
        if (spokeEl) {
          spokeEl.setAttribute('x2', nx.toFixed(1));
          spokeEl.setAttribute('y2', ny.toFixed(1));
          spokeEl.setAttribute('opacity', spokeOp.toFixed(2));
          spokeEl.setAttribute('stroke-width', spokeW.toFixed(2));
        }

        const nodeEl = nodeRefs.current[i];
        if (nodeEl) {
          nodeEl.setAttribute('cx', nx.toFixed(1));
          nodeEl.setAttribute('cy', ny.toFixed(1));
          nodeEl.setAttribute('r', r.toFixed(2));
        }

        const haloEl = haloRefs.current[i];
        if (haloEl) {
          haloEl.setAttribute('cx', nx.toFixed(1));
          haloEl.setAttribute('cy', ny.toFixed(1));
          haloEl.setAttribute('r', haloR.toFixed(2));
          haloEl.setAttribute('opacity', haloOp.toFixed(2));
        }
      }

      // 3. Dynamic cursor reticle & live tethers to nearest 3 nodes
      if (cursorReticleRef.current) {
        cursorReticleRef.current.setAttribute('cx', p.sx.toFixed(1));
        cursorReticleRef.current.setAttribute('cy', p.sy.toFixed(1));
        cursorReticleRef.current.setAttribute('opacity', (s * 0.45).toFixed(2));
      }

      nearest.sort((a, b) => a.dist - b.dist);
      for (let k = 0; k < 3; k++) {
        const linkEl = cursorLinkRefs.current[k];
        if (!linkEl) continue;
        const target = nearest[k];
        if (target && s > 0.02) {
          const op = Math.max(0, 1 - target.dist / 230) * s * 0.42;
          linkEl.setAttribute('x1', p.sx.toFixed(1));
          linkEl.setAttribute('y1', p.sy.toFixed(1));
          linkEl.setAttribute('x2', target.nx.toFixed(1));
          linkEl.setAttribute('y2', target.ny.toFixed(1));
          linkEl.setAttribute('opacity', op.toFixed(2));
        } else {
          linkEl.setAttribute('opacity', '0');
        }
      }

      // 4. Subtle parallax depth float on the studio desk centerpiece
      if (deskGroupRef.current) {
        const ox = (((p.sx - HUB_X) / 280) * 6.5 * s).toFixed(2);
        const oy = (((p.sy - HUB_Y) / 160) * 4.5 * s).toFixed(2);
        deskGroupRef.current.setAttribute('transform', `translate(${60 + Number(ox)}, ${40 + Number(oy)})`);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updatePointer = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    pointerRef.current.active = true;
    pointerRef.current.tx = ((clientX - rect.left) / rect.width) * 560;
    pointerRef.current.ty = ((clientY - rect.top) / rect.height) * 320;
  };

  const handleMouseMove = (e) => updatePointer(e.clientX, e.clientY);

  const handleTouchMove = (e) => {
    const touch = e.touches?.[0];
    if (touch) updatePointer(touch.clientX, touch.clientY);
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.tx = HUB_X;
    pointerRef.current.ty = HUB_Y;
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 560 320"
      fill="none"
      aria-hidden="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      className={`select-none cursor-crosshair ${className}`}
    >
      {/* Interactive dot-matrix grid backdrop */}
      <g>
        {STUDIO_BG_DOTS.map((dot, idx) => (
          <circle
            key={dot.id}
            ref={(el) => {
              dotRefs.current[idx] = el;
            }}
            cx={dot.x}
            cy={dot.y}
            r="1.1"
            fill={`rgb(${gridDotRgb})`}
            opacity="0.16"
          />
        ))}
      </g>

      {/* Radiating network spokes, interactive perimeter nodes & traveling signal pulses */}
      <g>
        {STUDIO_NETWORK_NODES.map((node, idx) => (
          <g key={node.id}>
            <line
              ref={(el) => {
                spokeRefs.current[idx] = el;
              }}
              x1={HUB_X}
              y1={HUB_Y}
              x2={node.x}
              y2={node.y}
              stroke={stroke}
              strokeWidth="0.95"
              opacity="0.2"
            />
            <motion.circle
              r="2.2"
              fill={stroke}
              initial={{ cx: HUB_X, cy: HUB_Y, opacity: 0 }}
              animate={{
                cx: [HUB_X, node.x],
                cy: [HUB_Y, node.y],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                duration: 2.8,
                delay: node.delay,
                repeat: Infinity,
                repeatDelay: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <circle
              ref={(el) => {
                haloRefs.current[idx] = el;
              }}
              cx={node.x}
              cy={node.y}
              r="0"
              stroke={stroke}
              strokeWidth="1"
              opacity="0"
            />
            <motion.circle
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={stroke}
              animate={{
                opacity: [0.42, 0.92, 0.42],
              }}
              transition={{
                duration: 3.2,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </g>
        ))}

        {/* Live hover connection lines to nearest 3 perimeter nodes */}
        {[0, 1, 2].map((k) => (
          <line
            key={k}
            ref={(el) => {
              cursorLinkRefs.current[k] = el;
            }}
            x1={HUB_X}
            y1={HUB_Y}
            x2={HUB_X}
            y2={HUB_Y}
            stroke={stroke}
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0"
          />
        ))}
        <circle
          ref={cursorReticleRef}
          cx={HUB_X}
          cy={HUB_Y}
          r="6"
          stroke={stroke}
          strokeWidth="1"
          opacity="0"
        />
      </g>

      {/* Studio Desk Centerpiece (shifted cleanly into the 560x320 stage center) */}
      <g ref={deskGroupRef} transform="translate(60, 40)">
        {/* Subtle architectural baseline & registration ticks */}
        <line x1="24" y1="204" x2="416" y2="204" stroke={stroke} strokeWidth="1.5" />
        <line x1="24" y1="200" x2="24" y2="208" stroke={muted} strokeWidth="1.2" />
        <line x1="416" y1="200" x2="416" y2="208" stroke={muted} strokeWidth="1.2" />

        {/* Studio Desk Surface & Legs */}
        <rect x="86" y="152" width="268" height="7" rx="2" fill={cardBg} stroke={stroke} strokeWidth="1.7" />
        <line x1="106" y1="159" x2="100" y2="204" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="334" y1="159" x2="340" y2="204" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />

        {/* Studio Monitor Stand & Widescreen Display */}
        <path d="M214 152 L210 132 H230 L226 152" fill={cardBg} stroke={stroke} strokeWidth="1.6" />
        <rect
          x="148"
          y="52"
          width="144"
          height="82"
          rx="8"
          fill={cardBg}
          stroke={stroke}
          strokeWidth="1.9"
        />
        {/* Top window chrome dots */}
        <circle cx="161" cy="63" r="2" fill={muted} />
        <circle cx="169" cy="63" r="2" fill={muted} />
        <circle cx="177" cy="63" r="2" fill={muted} />
        <line x1="148" y1="72" x2="292" y2="72" stroke={muted} strokeWidth="1" />

        {/* Left Code Pane inside Monitor */}
        <path d="M164 87 L158 93 L164 99" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M174 87 L180 93 L174 99" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="188" y1="90" x2="212" y2="90" stroke={muted} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="188" y1="97" x2="204" y2="97" stroke={muted} strokeWidth="1.5" strokeLinecap="round" />

        {/* Right Motion Curve & Timeline Tracks inside Monitor */}
        <path
          d="M226 102 C238 80, 260 104, 276 82"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="226" cy="102" r="2.5" fill={stroke} />
        <circle cx="276" cy="82" r="2.5" fill={stroke} />

        {/* Timeline Track Bar */}
        <rect x="160" y="114" width="120" height="10" rx="2" fill={fillBg} stroke={muted} strokeWidth="1" />
        <rect x="172" y="116" width="38" height="6" rx="1" fill={stroke} opacity="0.22" />
        <rect x="216" y="116" width="44" height="6" rx="1" fill={stroke} opacity="0.14" />

        {/* Animated Playhead Gliding Along Monitor Timeline */}
        <motion.g
          animate={{ x: [0, 74, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <line x1="176" y1="110" x2="176" y2="127" stroke={stroke} strokeWidth="1.5" />
          <polygon points="173,108 179,108 176,112" fill={stroke} />
        </motion.g>

        {/* Secondary Tablet / Keyboard on Desk */}
        <path d="M188 152 L198 144 H248 L254 152 Z" fill={cardBg} stroke={stroke} strokeWidth="1.5" />

        {/* Articulated Architect Desk Lamp (Left) */}
        <path d="M104 152 H126" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M115 152 L102 114 L126 88" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M120 82 L138 92 L128 100 L116 90 Z" fill={cardBg} stroke={stroke} strokeWidth="1.6" />
        <line x1="134" y1="98" x2="146" y2="112" stroke={muted} strokeWidth="1" strokeDasharray="2 3" />
        <line x1="128" y1="102" x2="136" y2="118" stroke={muted} strokeWidth="1" strokeDasharray="2 3" />

        {/* Coffee Mug + Minimal Studio Plant (Right) */}
        <rect x="302" y="136" width="16" height="16" rx="2" fill={cardBg} stroke={stroke} strokeWidth="1.5" />
        <path d="M318 140 C324 140, 324 148, 318 148" stroke={stroke} strokeWidth="1.5" />
        <path d="M308 130 C306 125, 311 124, 309 119" stroke={muted} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M313 130 C311 125, 316 124, 314 119" stroke={muted} strokeWidth="1.2" strokeLinecap="round" />

        {/* Small Studio Plant on Floor */}
        <path d="M52 204 L48 178 H72 L68 204 Z" fill={cardBg} stroke={stroke} strokeWidth="1.6" />
        <path d="M60 178 C60 158, 46 150, 44 138 C54 142, 60 154, 60 178 Z" fill={cardBg} stroke={stroke} strokeWidth="1.5" />
        <path d="M60 178 C60 154, 74 146, 78 134 C68 138, 60 152, 60 178 Z" fill={cardBg} stroke={stroke} strokeWidth="1.5" />

        {/* Floating Motion Keyframe Diamonds & Play Badge */}
        <motion.g
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon points="348,64 356,72 348,80 340,72" fill={cardBg} stroke={stroke} strokeWidth="1.5" />
          <circle cx="372" cy="96" r="13" fill={cardBg} stroke={stroke} strokeWidth="1.5" />
          <polygon points="369,91 378,96 369,101" fill={stroke} />
        </motion.g>

        <motion.g
          animate={{ y: [3, -3, 3] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="76" cy="72" r="11" fill={cardBg} stroke={stroke} strokeWidth="1.4" />
          <path d="M76 64 V80 M68 72 H84" stroke={muted} strokeWidth="1.2" />
        </motion.g>
      </g>
    </svg>
  );
}

/**
 * Monochrome editorial easel/studio illustration (00:21 in video).
 */
export function ProcessDeskIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      <line x1="28" y1="194" x2="232" y2="194" stroke="#141414" strokeWidth="1.5" />
      <rect
        x="64"
        y="54"
        width="128"
        height="84"
        rx="6"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="1.8"
      />
      <rect
        x="76"
        y="68"
        width="54"
        height="36"
        rx="2"
        fill="#F3F3F1"
        stroke="#141414"
        strokeWidth="1.2"
      />
      <line x1="142" y1="74" x2="178" y2="74" stroke="#141414" strokeWidth="1.6" />
      <line x1="142" y1="86" x2="172" y2="86" stroke="#7A7A78" strokeWidth="1.6" />
      <line x1="142" y1="98" x2="164" y2="98" stroke="#7A7A78" strokeWidth="1.6" />
      <line x1="108" y1="138" x2="92" y2="194" stroke="#141414" strokeWidth="1.8" />
      <line x1="148" y1="138" x2="164" y2="194" stroke="#141414" strokeWidth="1.8" />
      <circle cx="186" cy="148" r="13" fill="#FFFFFF" stroke="#141414" strokeWidth="1.5" />
      <path d="M183 143 L192 148 L183 153 Z" fill="#141414" />
    </svg>
  );
}

/**
 * Interactive 3D Dot-Matrix Sphere cut horizontally into Top & Bottom halves.
 * - Scroll/slide drives the horizontal split gap smoothly via GSAP ScrollTrigger.
 * - Hovering and moving the cursor through the sphere interactively ripples & repels individual dots.
 */
export function DotMatrixSplitSphere({ className = '' }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const scrollSplitRef = useRef(0.35);
  const mouseRef = useRef({ active: false, x: 140, y: 135, sx: 140, sy: 135 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return undefined;

    const width = 280;
    const height = 270;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx2d.scale(dpr, dpr);

    // Structured 3D latitude-ring dot matrix cut horizontally along the equator (--)
    const points = [];
    const latAnglesDeg = [-80, -68, -56, -44, -32, -20, -8, 8, 20, 32, 44, 56, 68, 80];

    latAnglesDeg.forEach((deg) => {
      const rad = (deg * Math.PI) / 180;
      const y = Math.sin(rad);
      const rAtY = Math.cos(rad);
      const count = Math.max(6, Math.round(rAtY * 34));
      const half = deg < 0 ? -1 : 1;

      for (let k = 0; k < count; k++) {
        const theta = (k / count) * Math.PI * 2;
        points.push({
          x: Math.cos(theta) * rAtY,
          y,
          z: Math.sin(theta) * rAtY,
          half,
          isCut: Math.abs(deg) === 8,
          ox: 0,
          oy: 0,
        });
      }
    });

    // Horizontal interior cut-plane rings at y = -0.14 and y = +0.14 (matching ±8 deg edge)
    const cutY = Math.sin((8 * Math.PI) / 180);
    [0.35, 0.65].forEach((ringR, rIdx) => {
      const count = 10 + rIdx * 8;
      for (let k = 0; k < count; k++) {
        const theta = (k / count) * Math.PI * 2;
        const x = Math.cos(theta) * ringR;
        const z = Math.sin(theta) * ringR;
        points.push({ x, y: -cutY, z, half: -1, isCut: true, ox: 0, oy: 0 });
        points.push({ x, y: cutY, z, half: 1, isCut: true, ox: 0, oy: 0 });
      }
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stCtx;
    if (!reducedMotion) {
      stCtx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: container,
          start: 'top 92%',
          end: 'bottom 15%',
          scrub: true,
          onUpdate: (self) => {
            scrollSplitRef.current = self.progress;
          },
        });
      }, containerRef);
    }

    let rafId;
    let phase = 0;
    let lastTime = performance.now();
    let currentGap = 14;

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reducedMotion) {
        phase += dt * 0.55;
      }

      const m = mouseRef.current;
      m.sx += (m.x - m.sx) * 0.22;
      m.sy += (m.y - m.sy) * 0.22;

      const targetGap = 10 + scrollSplitRef.current * 28 + (m.active ? 8 : 0);
      currentGap += (targetGap - currentGap) * 0.14;

      const cx = width / 2;
      const cy = height / 2;
      const radius = 84;
      const tiltX = 0.2 + scrollSplitRef.current * 0.08;
      const rotY = reducedMotion ? 0.3 : phase;

      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const projected = points.map((pt) => {
        const x1 = pt.x * cosY + pt.z * sinY;
        const z1 = -pt.x * sinY + pt.z * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const basePx = cx + x1 * radius;
        const basePy = cy + pt.half * currentGap + y2 * radius;

        let targetOx = 0;
        let targetOy = 0;
        let hoverBoost = 0;

        if (m.active && !reducedMotion) {
          const dx = basePx - m.sx;
          const dy = basePy - m.sy;
          const dist = Math.hypot(dx, dy);
          const influence = 66;
          if (dist < influence && dist > 0.001) {
            const force = Math.pow(1 - dist / influence, 1.8);
            targetOx = (dx / dist) * force * 22;
            targetOy = (dy / dist) * force * 22;
            hoverBoost = force;
          }
        }

        pt.ox += (targetOx - pt.ox) * 0.2;
        pt.oy += (targetOy - pt.oy) * 0.2;

        const depthNorm = (z2 + 1) * 0.5;
        return {
          px: basePx + pt.ox,
          py: basePy + pt.oy,
          z: z2,
          r: (pt.isCut ? 1.15 + depthNorm * 0.7 : 0.75 + depthNorm * 1.5) + hoverBoost * 1.35,
          opacity: Math.min(
            1,
            (pt.isCut ? 0.3 + depthNorm * 0.58 : 0.12 + depthNorm * 0.84) + hoverBoost * 0.35
          ),
        };
      });

      projected.sort((a, b) => a.z - b.z);

      ctx2d.clearRect(0, 0, width, height);

      // Subtle horizontal cut-plane indicator line
      ctx2d.save();
      ctx2d.strokeStyle = 'rgba(20, 20, 20, 0.15)';
      ctx2d.lineWidth = 1;
      ctx2d.setLineDash([3, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 108, cy);
      ctx2d.lineTo(cx + 108, cy);
      ctx2d.stroke();
      ctx2d.restore();

      for (let i = 0; i < projected.length; i++) {
        const d = projected[i];
        ctx2d.fillStyle = `rgba(20, 20, 20, ${d.opacity.toFixed(3)})`;
        ctx2d.beginPath();
        ctx2d.arc(d.px, d.py, d.r, 0, Math.PI * 2);
        ctx2d.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      stCtx?.revert();
    };
  }, []);

  const updateMouse = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current.active = true;
    mouseRef.current.x = ((clientX - rect.left) / rect.width) * 280;
    mouseRef.current.y = ((clientY - rect.top) / rect.height) * 270;
  };

  const handleMouseMove = (e) => updateMouse(e.clientX, e.clientY);

  const handleTouchMove = (e) => {
    const touch = e.touches?.[0];
    if (touch) updateMouse(touch.clientX, touch.clientY);
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      className={`relative inline-flex flex-col items-start select-none ${className}`}
    >
      {/* Soft radial shadow behind the split sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-[45%] -translate-y-[45%] h-[155px] w-[155px] sm:h-[185px] sm:w-[185px] rounded-full bg-[#141414]/[0.12] blur-2xl"
      />
      {/* Subtle grounding shadow beneath the sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 h-[16px] w-[130px] sm:h-[18px] sm:w-[150px] rounded-full bg-[#141414]/[0.14] blur-md"
      />
      <canvas
        ref={canvasRef}
        aria-label="Interactive horizontal split 3D dot-matrix sphere"
        className="relative z-10 w-[220px] sm:w-[260px] lg:w-[280px] h-auto cursor-crosshair"
        style={{ aspectRatio: '280 / 270' }}
      />
    </div>
  );
}
