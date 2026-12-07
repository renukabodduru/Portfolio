import { motion } from 'motion/react';
import { AlertTriangle, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from './Button';

/**
 * Visually engaging orbital pastel loader instead of a basic spinner or static skeleton.
 */
export function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading workspace data">
      <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-900/[0.08] p-8 sm:p-10 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] flex flex-col items-center justify-center text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[#F4F0FF] blur-[70px] opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#EEF5FF] blur-[70px] opacity-80"
        />

        {/* Concentric orbital animation */}
        <div className="relative h-24 w-24 flex items-center justify-center mb-5">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-[#5B3CE8]/40"
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-[#5B3CE8]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-3 rounded-full border border-[#2563EB]/30"
          >
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#2563EB]" />
          </motion.div>

          <motion.div
            animate={{ scale: [0.92, 1.06, 0.92] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-10 w-10 rounded-2xl bg-gradient-to-br from-[#F4F0FF] to-[#EEF5FF] border border-[#E4DBFF] flex items-center justify-center text-[#5B3CE8] shadow-sm"
          >
            <Sparkles className="h-4 w-4" />
          </motion.div>
        </div>

        <p className="text-sm font-semibold text-[#0B0D12]">Syncing Creative Studio OS</p>
        <p className="text-xs text-[#525866] mt-1 max-w-xs">
          Hydrating render velocity curves, deliverable stages, and review threads...
        </p>

        {/* Smooth wave progress bar */}
        <div className="mt-5 h-1.5 w-52 rounded-full bg-[#F4F0FF] overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#5B3CE8] via-[#2563EB] to-[#0D8A5E]"
          />
        </div>
      </div>

      {/* Staggered ambient card placeholders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { bg: 'bg-[#F4F0FF]/55', delay: 0 },
          { bg: 'bg-[#EEF5FF]/55', delay: 0.12 },
          { bg: 'bg-[#EEFBF5]/55', delay: 0.24 },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            animate={{ opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: item.delay }}
            className="rounded-2xl bg-white border border-slate-900/[0.06] p-5 space-y-3"
          >
            <div className={`h-8 w-8 rounded-xl ${item.bg}`} />
            <div className="h-3 w-28 rounded-full bg-slate-100" />
            <div className="h-6 w-16 rounded-lg bg-slate-100" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/**
 * Illustrated memorable empty state with floating pastel geometry.
 */
export function EmptyState({
  title = 'A clean slate in your queue',
  description = 'No deliverables match your current filter or search. Reset filters or start a fresh creative brief.',
  actionLabel = 'Reset filters',
  onAction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden rounded-3xl border border-slate-900/[0.08] bg-gradient-to-b from-white to-[#FBFBFD] px-6 py-14 text-center flex flex-col items-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-64 rounded-full bg-[#F4F0FF] blur-[70px] opacity-75"
      />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mb-5 h-16 w-16 rounded-2xl bg-white border border-[#E4DBFF] shadow-[0_12px_30px_rgba(91,60,232,0.12)] flex items-center justify-center"
      >
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="15" cy="20" r="8" fill="#F4F0FF" stroke="#5B3CE8" strokeWidth="1.5" />
          <circle cx="25" cy="20" r="8" fill="#EEF5FF" stroke="#2563EB" strokeWidth="1.5" />
        </svg>
      </motion.div>

      <h3 className="relative text-base font-semibold text-[#0B0D12]">{title}</h3>
      <p className="relative text-sm text-[#525866] mt-1 max-w-sm">{description}</p>
      {onAction && (
        <Button variant="pastel" size="sm" onClick={onAction} className="relative mt-5">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}

export function ErrorState({
  title = 'Studio sync paused momentarily',
  description = 'A simulated sync interruption paused loading your pipeline. Retry to restore the live creative workspace.',
  onRetry,
}) {
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl border border-[#FFE0E6] bg-gradient-to-b from-[#FFF2F4]/70 to-white px-6 py-14 text-center flex flex-col items-center"
    >
      <div className="h-14 w-14 rounded-2xl bg-white border border-[#FFE0E6] flex items-center justify-center text-[#D9385A] mb-4 shadow-sm">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-[#0B0D12]">{title}</h3>
      <p className="text-sm text-[#525866] mt-1 max-w-md">{description}</p>
      {onRetry && (
        <Button variant="primary" size="sm" onClick={onRetry} className="mt-5">
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Restore workspace</span>
        </Button>
      )}
    </motion.div>
  );
}
