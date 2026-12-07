import { useState } from 'react';
import { motion } from 'motion/react';
import { VELOCITY_SERIES } from '../../data/studioSaasData';

export function DeliveryVelocityChart() {
  const [range, setRange] = useState('7D');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const data = VELOCITY_SERIES[range];
  const width = 560;
  const height = 215;
  const padX = 28;
  const padY = 22;
  const maxVal = Math.max(...data.map((d) => Math.max(d.renders, d.reviews))) + 2;

  const points = data.map((d, idx) => {
    const x = padX + (idx * (width - padX * 2)) / Math.max(1, data.length - 1);
    const y = height - padY - (d.renders / maxVal) * (height - padY * 2);
    const yReview = height - padY - (d.reviews / maxVal) * (height - padY * 2);
    return { ...d, x, y, yReview };
  });

  const buildSmoothPath = (pts, key = 'y') => {
    if (pts.length === 0) return '';
    return pts.reduce((acc, pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt[key]}`;
      const prev = pts[idx - 1];
      const cx = (prev.x + pt.x) / 2;
      return `${acc} C ${cx} ${prev[key]}, ${cx} ${pt[key]}, ${pt.x} ${pt[key]}`;
    }, '');
  };

  const mainLine = buildSmoothPath(points, 'y');
  const reviewLine = buildSmoothPath(points, 'yReview');
  const areaPath = `${mainLine} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${
    height - padY
  } Z`;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-900/[0.08] p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)] flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[#F4F0FF] blur-[70px] opacity-75"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8A94A6]">
            Studio Output Rhythm
          </p>
          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#0B0D12]">
            Render &amp; Review Velocity
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 text-[11px] text-[#525866]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#5B3CE8]" />
              Renders
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]/60" />
              Approvals
            </span>
          </div>

          <div className="inline-flex rounded-full bg-[#FBFBFD] border border-slate-900/[0.08] p-0.5">
            {['7D', '30D'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setRange(tab);
                  setHoveredIdx(null);
                }}
                className={`relative px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                  range === tab ? 'text-[#0B0D12]' : 'text-[#8A94A6] hover:text-[#0B0D12]'
                }`}
              >
                {range === tab && (
                  <motion.span
                    layoutId="velocityRangePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white border border-slate-900/[0.08] shadow-2xs"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full rounded-2xl bg-[#FBFBFD]/70 border border-slate-900/[0.05] p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-52 overflow-visible">
          <defs>
            <linearGradient id="pastelArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5B3CE8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio) => {
            const y = padY + ratio * (height - padY * 2);
            return (
              <line
                key={ratio}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="rgba(15,23,42,0.06)"
                strokeDasharray="3 4"
              />
            );
          })}

          <motion.path
            key={`area-${range}`}
            d={areaPath}
            fill="url(#pastelArea)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />

          <motion.path
            key={`review-${range}`}
            d={reviewLine}
            fill="none"
            stroke="rgba(37, 99, 235, 0.5)"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.path
            key={`main-${range}`}
            d={mainLine}
            fill="none"
            stroke="#5B3CE8"
            strokeWidth="2.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />

          {points.map((pt, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <g key={pt.label}>
                {isActive && (
                  <line
                    x1={pt.x}
                    y1={padY}
                    x2={pt.x}
                    y2={height - padY}
                    stroke="rgba(91, 60, 232, 0.28)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 6 : 3.5}
                  fill="#ffffff"
                  stroke="#5B3CE8"
                  strokeWidth="2.2"
                  className="transition-all duration-150"
                />
                <text
                  x={pt.x}
                  y={height - 3}
                  textAnchor="middle"
                  className="fill-[#8A94A6] text-[10px] font-mono"
                >
                  {pt.label}
                </text>
                <rect
                  x={pt.x - 24}
                  y={0}
                  width={48}
                  height={height}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              </g>
            );
          })}
        </svg>

        {hoveredIdx !== null && points[hoveredIdx] && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-none absolute top-3 right-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-900/[0.08] px-3.5 py-2 shadow-sm text-xs"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8A94A6]">
              {points[hoveredIdx].label}
            </p>
            <p className="font-semibold text-[#0B0D12]">
              {points[hoveredIdx].renders} renders · {points[hoveredIdx].reviews} approved
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/**
 * Apple-inspired animated radial completion gauge + segmented stage breakdown.
 */
export function StageBreakdownChart({ deliverables }) {
  const total = Math.max(1, deliverables.length);
  const counts = {
    Approved: deliverables.filter((d) => d.stage === 'Approved').length,
    'In Review': deliverables.filter((d) => d.stage === 'In Review').length,
    'In Progress': deliverables.filter((d) => d.stage === 'In Progress').length,
  };

  const approvalPct = Math.round((counts.Approved / total) * 100);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (approvalPct / 100) * circumference;

  const segments = [
    {
      label: 'Approved',
      count: counts.Approved,
      bar: 'bg-[#0D8A5E]',
      pill: 'bg-[#EEFBF5] text-[#0D8A5E] border-[#D2F4E4]',
    },
    {
      label: 'In Review',
      count: counts['In Review'],
      bar: 'bg-[#5B3CE8]',
      pill: 'bg-[#F4F0FF] text-[#5B3CE8] border-[#E4DBFF]',
    },
    {
      label: 'In Progress',
      count: counts['In Progress'],
      bar: 'bg-[#2563EB]',
      pill: 'bg-[#EEF5FF] text-[#2563EB] border-[#D9E8FF]',
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-900/[0.08] p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)] flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#EEFBF5] blur-[65px] opacity-80"
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8A94A6]">
            Pipeline Health
          </p>
          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#0B0D12] mt-0.5">
            Completion Ring
          </h3>
          <p className="text-xs text-[#525866] mt-1">
            {counts.Approved} of {deliverables.length} deliverables shipped
          </p>
        </div>

        {/* Animated Radial SVG Gauge */}
        <div className="relative h-24 w-24 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 108 108" className="h-full w-full -rotate-90">
            <circle
              cx="54"
              cy="54"
              r={radius}
              fill="none"
              stroke="rgba(15,23,42,0.06)"
              strokeWidth="8"
            />
            <motion.circle
              cx="54"
              cy="54"
              r={radius}
              fill="none"
              stroke="#5B3CE8"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <span className="absolute text-base font-semibold tracking-tight text-[#0B0D12]">
            {approvalPct}%
          </span>
        </div>
      </div>

      <div className="relative z-10 space-y-3.5 my-5">
        {segments.map((seg) => {
          const pct = Math.round((seg.count / total) * 100);
          return (
            <div key={seg.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#0B0D12]">{seg.label}</span>
                <span className="font-mono text-[#525866]">
                  {seg.count} ({pct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#FBFBFD] border border-slate-900/[0.05] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${seg.bar}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 flex flex-wrap gap-1.5 pt-3 border-t border-slate-900/[0.06]">
        {segments.map((seg) => (
          <span
            key={seg.label}
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${seg.pill}`}
          >
            {seg.label}: {seg.count}
          </span>
        ))}
      </div>
    </div>
  );
}
