import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

const COLUMNS = [
  {
    id: 'In Progress',
    title: 'In Progress',
    subtitle: 'Active editing & motion builds',
    tone: 'sky',
    bg: 'bg-gradient-to-b from-[#EEF5FF]/70 to-white',
    border: 'border-[#D9E8FF]',
  },
  {
    id: 'In Review',
    title: 'In Review',
    subtitle: 'Awaiting client feedback',
    tone: 'lavender',
    bg: 'bg-gradient-to-b from-[#F4F0FF]/70 to-white',
    border: 'border-[#E4DBFF]',
  },
  {
    id: 'Approved',
    title: 'Approved',
    subtitle: 'Cleared for final handoff',
    tone: 'mint',
    bg: 'bg-gradient-to-b from-[#EEFBF5]/70 to-white',
    border: 'border-[#D2F4E4]',
  },
];

export default function PipelineBoard({ deliverables, onSelectDeliverable, onUpdateStage }) {
  const getNextAction = (stage) => {
    if (stage === 'In Progress') return { label: 'Send to Review', next: 'In Review', pct: 85 };
    if (stage === 'In Review') return { label: 'Mark Approved', next: 'Approved', pct: 100 };
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {COLUMNS.map((col, colIdx) => {
        const items = deliverables.filter((d) => d.stage === col.id);
        return (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: colIdx * 0.08 }}
            className={`rounded-3xl border ${col.border} ${col.bg} p-5 flex flex-col gap-4 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.08)]`}
          >
            <div className="flex items-start justify-between px-1">
              <div>
                <Badge tone={col.tone} dot>
                  {col.title}
                </Badge>
                <p className="text-[11px] text-[#525866] mt-1.5">{col.subtitle}</p>
              </div>
              <span className="h-7 w-7 rounded-full bg-white border border-slate-900/[0.08] flex items-center justify-center text-xs font-mono font-semibold text-[#0B0D12]">
                {items.length}
              </span>
            </div>

            <div className="space-y-3.5">
              {items.map((item) => {
                const action = getNextAction(item.stage);
                return (
                  <motion.div
                    layout
                    key={item.id}
                    whileHover={{ y: -3, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="rounded-2xl bg-white border border-slate-900/[0.08] p-4 space-y-3 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectDeliverable(item)}
                        className="text-left hover:text-[#5B3CE8] transition-colors cursor-pointer"
                      >
                        <p className="text-[11px] font-mono text-[#8A94A6]">
                          {item.id} · {item.client}
                        </p>
                        <h4 className="text-sm font-semibold text-[#0B0D12] mt-0.5">
                          {item.title}
                        </h4>
                      </button>
                      <span className="text-[11px] font-mono text-[#8A94A6] shrink-0">
                        {item.dueDate}
                      </span>
                    </div>

                    <p className="text-xs text-[#525866] line-clamp-2">{item.notes}</p>

                    <div className="pt-2.5 border-t border-slate-900/[0.05] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#8A94A6]">{item.tool}</span>
                      {action ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onUpdateStage(item.id, action.next, action.pct)}
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0D8A5E]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Ready
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
