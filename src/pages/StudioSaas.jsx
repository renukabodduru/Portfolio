import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  LayoutDashboard,
  FolderKanban,
  TableProperties,
  MessageSquareText,
  Settings,
  ArrowLeft,
  Bell,
  Search,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Compass,
  ArrowRight,
} from 'lucide-react';
import {
  INITIAL_ACTIVITY,
  INITIAL_DELIVERABLES,
  INITIAL_NOTIFICATIONS,
} from '../data/studioSaasData';
import { PROFILE } from '../data/portfolioData';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card, Input, Select } from '../components/ui/Primitives';
import { Dialog } from '../components/ui/Dialog';
import { DashboardSkeleton, ErrorState } from '../components/ui/StateViews';
import { DeliveryVelocityChart, StageBreakdownChart } from '../components/saas/StudioCharts';
import DeliverablesTable from '../components/saas/DeliverablesTable';
import PipelineBoard from '../components/saas/PipelineBoard';

gsap.registerPlugin(ScrollTrigger);

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'deliverables', label: 'Deliverables', icon: TableProperties },
  { id: 'pipeline', label: 'Pipeline', icon: FolderKanban },
  { id: 'reviews', label: 'Activity & Reviews', icon: MessageSquareText },
  { id: 'settings', label: 'Workspace Settings', icon: Settings },
];

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Capture every creative brief',
    desc: 'Add video edits, logo animations, or motion reels via "New Deliverable" with client and tool metadata.',
    tone: 'bg-[#F4F0FF] text-[#5B3CE8] border-[#E4DBFF]',
  },
  {
    step: '02',
    title: 'Track velocity & stage flow',
    desc: 'Watch weekly render rhythm evolve and drag deliverables smoothly across In Progress, Review, and Approved.',
    tone: 'bg-[#EEF5FF] text-[#2563EB] border-[#D9E8FF]',
  },
  {
    step: '03',
    title: 'Ship with clarity',
    desc: 'Inspect production notes, approve masters in one click, and monitor completion in the live radial ring.',
    tone: 'bg-[#EEFBF5] text-[#0D8A5E] border-[#D2F4E4]',
  },
];

function TiltMetricCard({ stat, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const Icon = stat.icon;

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0, rotateX: tilt.y, rotateY: tilt.x }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transformPerspective: 800 }}
      className="relative overflow-hidden rounded-3xl bg-white border border-slate-900/[0.08] p-5 shadow-[0_10px_30px_-16px_rgba(15,23,42,0.08)]"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-[#525866]">{stat.label}</span>
        <div
          className={`h-9 w-9 rounded-2xl ${stat.bg} border ${stat.border} flex items-center justify-center`}
        >
          <Icon className={`h-4 w-4 ${stat.ink}`} />
        </div>
      </div>
      <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B0D12]">
        {stat.value}
      </p>
      <p className="text-xs text-[#8A94A6] mt-1">{stat.delta}</p>
    </motion.div>
  );
}

export default function StudioSaas({ onNavigateHome }) {
  const [activeView, setActiveView] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const [deliverables, setDeliverables] = useState(INITIAL_DELIVERABLES);
  const [activity, setActivity] = useState(INITIAL_ACTIVITY);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState('');

  const [viewMode, setViewMode] = useState('ready'); // 'ready' | 'loading' | 'error'
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newCategory, setNewCategory] = useState('Video Editing');
  const [newTool, setNewTool] = useState('Premiere Pro');
  const [newNotes, setNewNotes] = useState('');

  const [autoNotify, setAutoNotify] = useState(true);
  const [compactDensity, setCompactDensity] = useState(false);
  const [ambientAtmosphere, setAmbientAtmosphere] = useState(true);

  const saasRootRef = useRef(null);
  const saasOrbOneRef = useRef(null);
  const saasOrbTwoRef = useRef(null);

  useEffect(() => {
    if (!ambientAtmosphere) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      if (saasOrbOneRef.current) {
        gsap.to(saasOrbOneRef.current, {
          y: -90,
          ease: 'none',
          scrollTrigger: { trigger: saasRootRef.current, start: 'top top', end: 'bottom bottom', scrub: 1.3 },
        });
      }
      if (saasOrbTwoRef.current) {
        gsap.to(saasOrbTwoRef.current, {
          y: 85,
          ease: 'none',
          scrollTrigger: { trigger: saasRootRef.current, start: 'top top', end: 'bottom bottom', scrub: 1.3 },
        });
      }
    }, saasRootRef);
    return () => ctx.revert();
  }, [ambientAtmosphere]);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const nextReviewItem = deliverables.find((d) => d.stage === 'In Review') || deliverables[0];

  const stats = useMemo(() => {
    const total = deliverables.length;
    const approved = deliverables.filter((d) => d.stage === 'Approved').length;
    const inReview = deliverables.filter((d) => d.stage === 'In Review').length;
    const avgProgress = Math.round(
      deliverables.reduce((sum, d) => sum + d.progress, 0) / Math.max(1, total)
    );
    return [
      {
        label: 'Active Deliverables',
        value: String(total),
        delta: 'Across 3 studio tracks',
        icon: Layers,
        bg: 'bg-[#F4F0FF]',
        border: 'border-[#E4DBFF]',
        ink: 'text-[#5B3CE8]',
      },
      {
        label: 'Awaiting Review',
        value: String(inReview),
        delta: 'Client feedback queue',
        icon: Clock,
        bg: 'bg-[#EEF5FF]',
        border: 'border-[#D9E8FF]',
        ink: 'text-[#2563EB]',
      },
      {
        label: 'Approved Masters',
        value: String(approved),
        delta: `${Math.round((approved / Math.max(1, total)) * 100)}% completion rate`,
        icon: CheckCircle2,
        bg: 'bg-[#EEFBF5]',
        border: 'border-[#D2F4E4]',
        ink: 'text-[#0D8A5E]',
      },
      {
        label: 'Avg. Progress',
        value: `${avgProgress}%`,
        delta: 'Live pipeline velocity',
        icon: Sparkles,
        bg: 'bg-[#FFF2F4]',
        border: 'border-[#FFE0E6]',
        ink: 'text-[#D9385A]',
      },
    ];
  }, [deliverables]);

  const handleUpdateStage = (id, nextStage, nextProgress) => {
    setDeliverables((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, stage: nextStage, progress: nextProgress } : item
      )
    );
    const targetItem = deliverables.find((d) => d.id === id);
    if (targetItem) {
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          actor: PROFILE.name,
          action: `updated stage to ${nextStage} for`,
          target: targetItem.title,
          time: 'Just now',
          tone: nextStage === 'Approved' ? 'mint' : 'lavender',
        },
        ...prev,
      ]);
      if (selectedItem?.id === id) {
        setSelectedItem((prev) =>
          prev ? { ...prev, stage: nextStage, progress: nextProgress } : null
        );
      }
    }
  };

  const handleCreateDeliverable = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const nextNum = 104 + deliverables.length;
    const created = {
      id: `DEL-${nextNum}`,
      title: newTitle.trim(),
      client: newClient.trim() || 'Studio Internal',
      category: newCategory,
      stage: 'In Progress',
      progress: 25,
      dueDate: 'Dec 22',
      tool: newTool,
      notes: newNotes.trim() || 'Initial creative brief added inside Creative Studio OS.',
    };
    setDeliverables((prev) => [created, ...prev]);
    setActivity((prev) => [
      {
        id: `act-${Date.now()}`,
        actor: PROFILE.name,
        action: 'created new deliverable',
        target: created.title,
        time: 'Just now',
        tone: 'sky',
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewClient('');
    setNewNotes('');
    setCreateOpen(false);
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const renderSidebarNav = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#F4F0FF] to-[#EEF5FF] border border-[#E4DBFF] flex items-center justify-center text-xs font-mono font-semibold text-[#5B3CE8] shrink-0">
              OS
            </span>
            {(!sidebarCollapsed || isMobile) && (
              <div className="truncate">
                <p className="text-sm font-semibold tracking-tight text-[#0B0D12] truncate">
                  Creative Studio OS
                </p>
                <p className="text-[11px] text-[#8A94A6] truncate">Interactive SaaS</p>
              </div>
            )}
          </div>
          {!isMobile && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="h-7 w-7 rounded-lg text-[#8A94A6] hover:bg-slate-900/[0.04] hover:text-[#0B0D12] flex items-center justify-center shrink-0 cursor-pointer"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        <nav aria-label="Studio workspace navigation" className="space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveView(item.id);
                  if (isMobile) setMobileDrawerOpen(false);
                }}
                title={sidebarCollapsed && !isMobile ? item.label : undefined}
                className={`relative w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#0B0D12]' : 'text-[#525866] hover:text-[#0B0D12]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={isMobile ? 'saasMobileNav' : 'saasSidebarPill'}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#F4F0FF] to-[#EEF5FF]/70 border border-[#E4DBFF]"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    active ? 'text-[#5B3CE8]' : 'text-[#8A94A6]'
                  }`}
                />
                {(!sidebarCollapsed || isMobile) && (
                  <span className="relative z-10 truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-900/[0.06] space-y-1.5">
        <button
          type="button"
          onClick={() => {
            setTourStep(0);
            setTourOpen(true);
          }}
          className="w-full flex items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-medium text-[#5B3CE8] bg-[#F4F0FF]/60 hover:bg-[#F4F0FF] transition-colors cursor-pointer"
        >
          <Compass className="h-4 w-4 shrink-0" />
          {(!sidebarCollapsed || isMobile) && <span>Studio Walkthrough</span>}
        </button>

        <button
          type="button"
          onClick={onNavigateHome}
          className="w-full flex items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-medium text-[#525866] hover:bg-[#FBFBFD] hover:text-[#0B0D12] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          {(!sidebarCollapsed || isMobile) && <span>Back to Portfolio</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div ref={saasRootRef} className="relative min-h-screen bg-[#FFFFFF] text-[#0B0D12] flex overflow-x-hidden">
      {/* Subtle animated pastel atmosphere backdrop with scroll parallax */}
      {ambientAtmosphere && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div ref={saasOrbOneRef} className="absolute inset-0 will-change-transform">
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-32 right-1/4 h-[420px] w-[420px] rounded-full bg-[#F4F0FF] blur-[120px] opacity-65"
            />
          </div>
          <div ref={saasOrbTwoRef} className="absolute inset-0 will-change-transform">
            <motion.div
              animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
              transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 left-1/4 h-[380px] w-[380px] rounded-full bg-[#EEF5FF] blur-[120px] opacity-65"
            />
          </div>
        </div>
      )}

      {/* Desktop Minimal Sidebar */}
      <aside
        className={`relative z-10 hidden lg:block shrink-0 bg-white/85 backdrop-blur-xl border-r border-slate-900/[0.06] transition-all duration-300 ${
          sidebarCollapsed ? 'w-[78px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderSidebarNav(false)}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/30 backdrop-blur-xs lg:hidden"
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-72 bg-white border-r border-slate-900/[0.08] relative"
            >
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close sidebar"
                className="absolute top-4 right-4 h-8 w-8 rounded-full border border-slate-900/[0.08] flex items-center justify-center text-[#525866]"
              >
                <X className="h-4 w-4" />
              </button>
              {renderSidebarNav(true)}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="relative z-10 flex-1 min-w-0 flex flex-col">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-900/[0.06] px-4 sm:px-8 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open workspace navigation"
                className="lg:hidden h-9 w-9 rounded-full border border-slate-900/[0.08] bg-white flex items-center justify-center text-[#0B0D12]"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className="hidden md:block w-72">
                <Input
                  id="global-saas-search"
                  icon={Search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, clients, IDs..."
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div
                aria-label="Preview workspace states"
                className="hidden sm:inline-flex items-center rounded-full bg-[#FBFBFD] border border-slate-900/[0.08] p-0.5 text-[11px]"
              >
                {[
                  { id: 'ready', label: 'Live' },
                  { id: 'loading', label: 'Loading' },
                  { id: 'error', label: 'Error' },
                ].map((state) => (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setViewMode(state.id)}
                    className={`px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                      viewMode === state.id
                        ? 'bg-white text-[#0B0D12] shadow-2xs border border-slate-900/[0.06]'
                        : 'text-[#8A94A6] hover:text-[#0B0D12]'
                    }`}
                  >
                    {state.label}
                  </button>
                ))}
              </div>

              <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">New Deliverable</span>
              </Button>

              {/* Notifications Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((prev) => !prev);
                    setProfileOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative h-9 w-9 rounded-full border border-slate-900/[0.08] bg-white flex items-center justify-center text-[#0B0D12] hover:bg-[#FBFBFD] cursor-pointer"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && autoNotify && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#5B3CE8]" />
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      className="absolute right-0 mt-2 w-80 rounded-3xl bg-white border border-slate-900/[0.08] shadow-xl p-4 z-40"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-[#0B0D12]">
                          Notifications ({unreadCount})
                        </span>
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="text-[11px] font-medium text-[#5B3CE8] hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      </div>
                      <div className="space-y-2">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`rounded-2xl p-3 border text-xs ${
                              n.unread
                                ? 'bg-[#F4F0FF]/45 border-[#E4DBFF]'
                                : 'bg-[#FBFBFD] border-slate-900/[0.05]'
                            }`}
                          >
                            <p className="font-medium text-[#0B0D12]">{n.title}</p>
                            <p className="text-[#525866] mt-0.5">{n.detail}</p>
                            <p className="text-[10px] font-mono text-[#8A94A6] mt-1">{n.time}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((prev) => !prev);
                    setNotifOpen(false);
                  }}
                  aria-label="Open profile menu"
                  className="flex items-center gap-2 rounded-full border border-slate-900/[0.08] bg-white pl-1.5 pr-3 py-1 hover:bg-[#FBFBFD] cursor-pointer"
                >
                  <span className="h-7 w-7 rounded-full bg-[#F4F0FF] border border-[#E4DBFF] flex items-center justify-center text-[11px] font-mono font-semibold text-[#5B3CE8]">
                    RB
                  </span>
                  <span className="hidden md:inline text-xs font-medium text-[#0B0D12]">
                    {PROFILE.name}
                  </span>
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      className="absolute right-0 mt-2 w-64 rounded-3xl bg-white border border-slate-900/[0.08] shadow-xl p-4 z-40 space-y-3"
                    >
                      <div className="pb-3 border-b border-slate-900/[0.06]">
                        <p className="text-sm font-semibold text-[#0B0D12]">{PROFILE.name}</p>
                        <p className="text-xs text-[#525866] truncate">{PROFILE.email}</p>
                        <Badge tone="lavender" className="mt-2">
                          Studio Owner
                        </Badge>
                      </div>
                      <button
                        type="button"
                        onClick={onNavigateHome}
                        className="w-full flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-medium text-[#0B0D12] hover:bg-[#FBFBFD] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Return to Portfolio</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 px-4 sm:px-8 py-7 max-w-7xl w-full mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A94A6]">
                Creative Studio OS · Interactive Experience
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#0B0D12]">
                {SIDEBAR_ITEMS.find((i) => i.id === activeView)?.label}
              </h1>
            </div>
            <button
              type="button"
              onClick={onNavigateHome}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#525866] hover:text-[#0B0D12]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </button>
          </div>

          {viewMode === 'loading' ? (
            <DashboardSkeleton />
          ) : viewMode === 'error' ? (
            <ErrorState onRetry={() => setViewMode('ready')} />
          ) : (
            <AnimatePresence mode="wait">
              {activeView === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, scale: 0.99, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.99, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={compactDensity ? 'space-y-4' : 'space-y-7'}
                >
                  {/* Layered Editorial Storytelling Hero Strip */}
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F4F0FF]/70 via-white to-[#EEF5FF]/70 border border-slate-900/[0.08] p-6 sm:p-8 shadow-[0_14px_40px_-20px_rgba(15,23,42,0.08)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-7 space-y-2.5">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#E4DBFF] px-3 py-1 text-[11px] font-medium text-[#5B3CE8]">
                          <Sparkles className="h-3 w-3" />
                          <span>Studio Pulse · Live Workspace</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0B0D12]">
                          Welcome back, Renuka. Your creative pipeline is in motion.
                        </h2>
                        <p className="text-sm text-[#525866] max-w-xl leading-relaxed">
                          Track video edits, brand motion deliveries, and client feedback inside
                          one calm, focused workspace.
                        </p>
                      </div>

                      {nextReviewItem && (
                        <motion.div
                          whileHover={{ y: -3 }}
                          onClick={() => setSelectedItem(nextReviewItem)}
                          className="lg:col-span-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-900/[0.08] p-4 shadow-sm cursor-pointer"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B3CE8]">
                              Up Next for Sign-off
                            </span>
                            <span className="text-[11px] font-mono text-[#8A94A6]">
                              {nextReviewItem.dueDate}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#0B0D12]">
                            {nextReviewItem.title}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between text-xs text-[#525866]">
                            <span>{nextReviewItem.client}</span>
                            <span className="inline-flex items-center gap-1 text-[#5B3CE8] font-medium">
                              Inspect <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Mouse-Reactive 3D-Tilt KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {stats.map((stat, idx) => (
                      <TiltMetricCard key={stat.label} stat={stat} index={idx} />
                    ))}
                  </div>

                  {/* Charts Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-8">
                      <DeliveryVelocityChart />
                    </div>
                    <div className="lg:col-span-4">
                      <StageBreakdownChart deliverables={deliverables} />
                    </div>
                  </div>

                  {/* Queue + Storytelling Activity */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                    <div className="xl:col-span-8">
                      <DeliverablesTable
                        deliverables={deliverables}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        onSelectDeliverable={setSelectedItem}
                        onUpdateStage={handleUpdateStage}
                        compact
                      />
                    </div>
                    <div className="xl:col-span-4">
                      <div className="rounded-3xl bg-white border border-slate-900/[0.08] p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)]">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8A94A6]">
                              Storyline
                            </p>
                            <h3 className="text-base font-semibold text-[#0B0D12]">
                              Recent Activity
                            </h3>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setActiveView('reviews')}
                          >
                            View all
                          </Button>
                        </div>

                        <div className="space-y-3.5">
                          {activity.slice(0, 5).map((item) => (
                            <div
                              key={item.id}
                              className="flex items-start gap-3 pb-3.5 border-b border-slate-900/[0.05] last:border-b-0 last:pb-0"
                            >
                              <span className="mt-1.5 h-2 w-2 rounded-full bg-[#5B3CE8] shrink-0" />
                              <div className="text-xs leading-relaxed">
                                <p className="text-[#0B0D12]">
                                  <span className="font-semibold">{item.actor}</span>{' '}
                                  <span className="text-[#525866]">{item.action}</span>{' '}
                                  <span className="font-medium">{item.target}</span>
                                </p>
                                <p className="text-[10px] font-mono text-[#8A94A6] mt-0.5">
                                  {item.time}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === 'deliverables' && (
                <motion.div
                  key="deliverables"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <DeliverablesTable
                    deliverables={deliverables}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onSelectDeliverable={setSelectedItem}
                    onUpdateStage={handleUpdateStage}
                  />
                </motion.div>
              )}

              {activeView === 'pipeline' && (
                <motion.div
                  key="pipeline"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PipelineBoard
                    deliverables={deliverables}
                    onSelectDeliverable={setSelectedItem}
                    onUpdateStage={handleUpdateStage}
                  />
                </motion.div>
              )}

              {activeView === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-900/[0.08] p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)]">
                    <h3 className="text-base font-semibold text-[#0B0D12] mb-5">
                      Studio Activity Storyline
                    </h3>
                    <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-900/[0.08]">
                      {activity.map((item, idx) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="relative flex items-start justify-between gap-4 rounded-2xl bg-[#FBFBFD] border border-slate-900/[0.06] p-4"
                        >
                          <span className="absolute -left-[21px] top-5 h-2.5 w-2.5 rounded-full bg-white border-2 border-[#5B3CE8]" />
                          <p className="text-sm text-[#0B0D12]">
                            <span className="font-semibold">{item.actor}</span>{' '}
                            <span className="text-[#525866]">{item.action}</span>{' '}
                            <span className="font-medium text-[#5B3CE8]">{item.target}</span>
                          </p>
                          <span className="text-[11px] font-mono text-[#8A94A6] shrink-0">
                            {item.time}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <StageBreakdownChart deliverables={deliverables} />
                  </div>
                </motion.div>
              )}

              {activeView === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <Card className="lg:col-span-7 rounded-3xl space-y-6">
                    <div>
                      <h3 className="text-base font-semibold text-[#0B0D12]">
                        Workspace Preferences
                      </h3>
                      <p className="text-xs text-[#525866] mt-0.5">
                        Customize Creative Studio OS atmosphere, density, and alert badges.
                      </p>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-slate-900/[0.06]">
                      <label className="flex items-center justify-between gap-4 cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-[#0B0D12]">
                            Client approval notifications
                          </p>
                          <p className="text-xs text-[#525866]">
                            Show unread indicator dot on top navigation bell
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={autoNotify}
                          onChange={(e) => setAutoNotify(e.target.checked)}
                          className="h-4 w-4 accent-[#5B3CE8]"
                        />
                      </label>

                      <label className="flex items-center justify-between gap-4 cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-[#0B0D12]">
                            Compact overview spacing
                          </p>
                          <p className="text-xs text-[#525866]">
                            Tighten vertical rhythm across Overview cards
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={compactDensity}
                          onChange={(e) => setCompactDensity(e.target.checked)}
                          className="h-4 w-4 accent-[#5B3CE8]"
                        />
                      </label>

                      <label className="flex items-center justify-between gap-4 cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-[#0B0D12]">
                            Ambient pastel atmosphere
                          </p>
                          <p className="text-xs text-[#525866]">
                            Soft floating lavender &amp; sky washes behind workspace
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={ambientAtmosphere}
                          onChange={(e) => setAmbientAtmosphere(e.target.checked)}
                          className="h-4 w-4 accent-[#5B3CE8]"
                        />
                      </label>
                    </div>
                  </Card>

                  {/* Live Miniature Workspace Preview */}
                  <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-900/[0.08] p-6 shadow-sm space-y-4">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#8A94A6]">
                      Live Surface Preview
                    </p>
                    <div
                      className={`rounded-2xl border border-slate-900/[0.08] p-4 transition-all ${
                        ambientAtmosphere
                          ? 'bg-gradient-to-br from-[#F4F0FF]/60 via-white to-[#EEF5FF]/60'
                          : 'bg-[#FBFBFD]'
                      }`}
                    >
                      <div className={compactDensity ? 'space-y-2' : 'space-y-3.5'}>
                        <div className="flex items-center justify-between">
                          <span className="h-2.5 w-20 rounded-full bg-[#0B0D12]/15" />
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              autoNotify ? 'bg-[#5B3CE8]' : 'bg-slate-200'
                            }`}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-10 rounded-xl bg-white border border-slate-900/[0.06]" />
                          <div className="h-10 rounded-xl bg-white border border-slate-900/[0.06]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>
      </div>

      {/* Onboarding Walkthrough Modal */}
      <Dialog
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        title="Creative Studio OS Walkthrough"
        subtitle="3-Step Studio Guide"
      >
        <div className="space-y-5">
          <div className="flex gap-2">
            {ONBOARDING_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setTourStep(idx)}
                className={`flex-1 h-1.5 rounded-full transition-colors cursor-pointer ${
                  idx <= tourStep ? 'bg-[#5B3CE8]' : 'bg-slate-100'
                }`}
                aria-label={`Step ${idx + 1}`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tourStep}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
              className="rounded-2xl bg-[#FBFBFD] border border-slate-900/[0.07] p-5 space-y-2.5"
            >
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${ONBOARDING_STEPS[tourStep].tone}`}
              >
                Step {ONBOARDING_STEPS[tourStep].step} of 03
              </span>
              <h3 className="text-base font-semibold text-[#0B0D12]">
                {ONBOARDING_STEPS[tourStep].title}
              </h3>
              <p className="text-sm text-[#525866] leading-relaxed">
                {ONBOARDING_STEPS[tourStep].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between items-center pt-1">
            <Button
              variant="ghost"
              size="sm"
              disabled={tourStep === 0}
              onClick={() => setTourStep((s) => Math.max(0, s - 1))}
            >
              Previous
            </Button>
            {tourStep < ONBOARDING_STEPS.length - 1 ? (
              <Button variant="primary" size="sm" onClick={() => setTourStep((s) => s + 1)}>
                Next step
              </Button>
            ) : (
              <Button variant="primary" size="sm" onClick={() => setTourOpen(false)}>
                Start creating
              </Button>
            )}
          </div>
        </div>
      </Dialog>

      {/* Create New Deliverable Dialog */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Deliverable"
        subtitle="Creative Studio OS"
      >
        <form onSubmit={handleCreateDeliverable} className="space-y-4">
          <Input
            id="new-title"
            label="Deliverable title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="e.g., Product Launch Motion Teaser"
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              id="new-client"
              label="Client / Series"
              value={newClient}
              onChange={(e) => setNewClient(e.target.value)}
              placeholder="e.g., Zenix Labs"
            />
            <Select
              id="new-category"
              label="Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              <option>Video Editing</option>
              <option>Motion Graphics</option>
              <option>Logo &amp; Brand</option>
            </Select>
          </div>
          <Select
            id="new-tool"
            label="Primary Tool"
            value={newTool}
            onChange={(e) => setNewTool(e.target.value)}
          >
            <option>Premiere Pro</option>
            <option>After Effects</option>
            <option>Illustrator</option>
            <option>Canva</option>
          </Select>
          <Input
            id="new-notes"
            label="Production notes"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
            placeholder="Frame rate, pacing, or brand direction..."
          />
          <div className="pt-2 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add to Pipeline
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Deliverable Inspection Dialog */}
      <Dialog
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ''}
        subtitle={selectedItem ? `${selectedItem.id} · ${selectedItem.client}` : ''}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                tone={
                  selectedItem.stage === 'Approved'
                    ? 'mint'
                    : selectedItem.stage === 'In Review'
                    ? 'lavender'
                    : 'sky'
                }
                dot
              >
                {selectedItem.stage}
              </Badge>
              <Badge tone="neutral">{selectedItem.category}</Badge>
              <Badge tone="neutral">{selectedItem.tool}</Badge>
            </div>

            <p className="text-sm text-[#525866] leading-relaxed">{selectedItem.notes}</p>

            <div className="rounded-2xl bg-[#FBFBFD] border border-slate-900/[0.06] p-4 space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-[#525866]">Completion</span>
                <span className="font-mono text-[#0B0D12]">{selectedItem.progress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white border border-slate-900/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#5B3CE8] transition-all"
                  style={{ width: `${selectedItem.progress}%` }}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-end gap-2">
              {selectedItem.stage !== 'In Review' && (
                <Button
                  variant="secondary"
                  onClick={() => handleUpdateStage(selectedItem.id, 'In Review', 85)}
                >
                  Move to Review
                </Button>
              )}
              {selectedItem.stage !== 'Approved' && (
                <Button
                  variant="primary"
                  onClick={() => handleUpdateStage(selectedItem.id, 'Approved', 100)}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Approve Deliverable</span>
                </Button>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
