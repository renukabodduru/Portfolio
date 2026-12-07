import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, ArrowUpDown, CheckCircle2, RotateCcw, Eye } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Primitives';
import { EmptyState } from '../ui/StateViews';

const STAGE_BADGE_TONE = {
  Approved: 'mint',
  'In Review': 'lavender',
  'In Progress': 'sky',
};

const STAGE_FILTERS = ['All', 'In Progress', 'In Review', 'Approved'];

export default function DeliverablesTable({
  deliverables,
  searchQuery,
  onSearchChange,
  onSelectDeliverable,
  onUpdateStage,
  compact = false,
}) {
  const [stageFilter, setStageFilter] = useState('All');
  const [sortBy, setSortBy] = useState('id');
  const [sortAsc, setSortAsc] = useState(true);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return deliverables
      .filter((item) => {
        const matchesStage = stageFilter === 'All' || item.stage === stageFilter;
        const matchesQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.client.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q);
        return matchesStage && matchesQuery;
      })
      .sort((a, b) => {
        const dir = sortAsc ? 1 : -1;
        if (sortBy === 'progress') return (a.progress - b.progress) * dir;
        return a[sortBy].localeCompare(b[sortBy]) * dir;
      });
  }, [deliverables, searchQuery, stageFilter, sortBy, sortAsc]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortBy(field);
      setSortAsc(true);
    }
  };

  const displayRows = compact ? filteredRows.slice(0, 5) : filteredRows;

  return (
    <div className="rounded-3xl bg-white border border-slate-900/[0.08] shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)] overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-900/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8A94A6]">
            Production Queue
          </p>
          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#0B0D12]">
            Active Deliverables
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <Input
            id="table-search"
            icon={Search}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter title, client, ID..."
            className="w-full sm:w-56"
          />

          <div
            role="tablist"
            aria-label="Filter deliverables by stage"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#FBFBFD] border border-slate-900/[0.08] p-1"
          >
            {STAGE_FILTERS.map((stage) => {
              const active = stageFilter === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageFilter(stage)}
                  className={`relative px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#0B0D12]' : 'text-[#525866] hover:text-[#0B0D12]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="deliverableStageFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white border border-slate-900/[0.08] shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">{stage}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {displayRows.length === 0 ? (
        <div className="p-6">
          <EmptyState
            onAction={() => {
              setStageFilter('All');
              onSearchChange('');
            }}
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-900/[0.06] bg-[#FBFBFD]/80 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8A94A6]">
                <th className="py-3.5 pl-6 pr-3 font-medium">
                  <button
                    type="button"
                    onClick={() => toggleSort('title')}
                    className="inline-flex items-center gap-1 hover:text-[#0B0D12] cursor-pointer"
                  >
                    Deliverable
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="py-3.5 px-3 font-medium hidden sm:table-cell">Category</th>
                <th className="py-3.5 px-3 font-medium">Stage</th>
                <th className="py-3.5 px-3 font-medium hidden md:table-cell">
                  <button
                    type="button"
                    onClick={() => toggleSort('progress')}
                    className="inline-flex items-center gap-1 hover:text-[#0B0D12] cursor-pointer"
                  >
                    Progress
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="py-3.5 px-3 font-medium hidden lg:table-cell">Due</th>
                <th className="py-3.5 pl-3 pr-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/[0.05] text-sm">
              <AnimatePresence initial={false}>
                {displayRows.map((row, idx) => (
                  <motion.tr
                    key={row.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.03 }}
                    className="group hover:bg-[#F4F0FF]/25 transition-colors"
                  >
                    <td className="py-4 pl-6 pr-3">
                      <button
                        type="button"
                        onClick={() => onSelectDeliverable(row)}
                        className="text-left group-hover:text-[#5B3CE8] transition-colors cursor-pointer"
                      >
                        <p className="font-medium text-[#0B0D12] group-hover:text-[#5B3CE8]">
                          {row.title}
                        </p>
                        <p className="text-xs text-[#8A94A6] font-mono mt-0.5">
                          {row.id} · {row.client}
                        </p>
                      </button>
                    </td>
                    <td className="py-4 px-3 hidden sm:table-cell">
                      <span className="text-xs text-[#525866]">{row.category}</span>
                    </td>
                    <td className="py-4 px-3">
                      <Badge tone={STAGE_BADGE_TONE[row.stage]} dot>
                        {row.stage}
                      </Badge>
                    </td>
                    <td className="py-4 px-3 hidden md:table-cell">
                      <div className="flex items-center gap-2.5 w-32">
                        <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${row.progress}%` }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-[#5B3CE8]"
                          />
                        </div>
                        <span className="text-xs font-mono text-[#525866] w-8 text-right">
                          {row.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-3 hidden lg:table-cell text-xs font-mono text-[#525866]">
                      {row.dueDate}
                    </td>
                    <td className="py-4 pl-3 pr-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`Inspect ${row.title}`}
                          onClick={() => onSelectDeliverable(row)}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span className="hidden xl:inline">Inspect</span>
                        </Button>
                        {row.stage !== 'Approved' ? (
                          <Button
                            variant="pastel"
                            size="sm"
                            onClick={() => onUpdateStage(row.id, 'Approved', 100)}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Approve</span>
                          </Button>
                        ) : (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onUpdateStage(row.id, 'In Review', 85)}
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Reopen</span>
                          </Button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
