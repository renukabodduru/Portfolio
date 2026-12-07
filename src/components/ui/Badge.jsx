const TONE_CLASSES = {
  lavender: 'bg-[#F4F0FF] border-[#E4DBFF] text-[#5B3CE8]',
  sky: 'bg-[#EEF5FF] border-[#D9E8FF] text-[#2563EB]',
  mint: 'bg-[#EEFBF5] border-[#D2F4E4] text-[#0D8A5E]',
  blush: 'bg-[#FFF2F4] border-[#FFE0E6] text-[#D9385A]',
  neutral: 'bg-[#FBFBFD] border-slate-900/[0.08] text-[#525866]',
};

export function Badge({ children, tone = 'neutral', dot = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[11px] font-mono font-medium whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />}
      {children}
    </span>
  );
}
