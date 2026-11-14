import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Search,
  FileCode2,
  Terminal,
  ShieldAlert,
  Rocket,
  Check,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Users,
} from 'lucide-react';
import {
  ROADMAP_PHASES,
  type RoadmapPhase,
  buildTimelineWhatsAppMessage,
  buildTimelineWhatsAppUrl,
  normalizeWhatsAppNumber,
} from '../types/emergence';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  FileCode2,
  Terminal,
  ShieldAlert,
  Rocket,
};

export interface EmergenceTimelineProps {
  className?: string;
  initialPhaseIndex?: number;
  onPhaseChange?: (phase: RoadmapPhase, index: number) => void;
}

export function EmergenceTimeline({
  className = '',
  initialPhaseIndex = 0,
  onPhaseChange,
}: EmergenceTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, Math.min(initialPhaseIndex, ROADMAP_PHASES.length - 1))
  );
  const reduceMotion = useReducedMotion();

  const currentPhase = ROADMAP_PHASES[activeIndex];

  const selectPhase = (index: number) => {
    const clamped = Math.max(0, Math.min(index, ROADMAP_PHASES.length - 1));
    setActiveIndex(clamped);
    onPhaseChange?.(ROADMAP_PHASES[clamped], clamped);
  };

  // Keyboard accessibility handler for Left/Right arrows and Home/End
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectPhase(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectPhase(activeIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectPhase(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectPhase(ROADMAP_PHASES.length - 1);
    }
  };

  const rawPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '27749442626';
  const whatsappNumber = normalizeWhatsAppNumber(rawPhone) || '27749442626';
  const whatsappUrl =
    buildTimelineWhatsAppUrl(whatsappNumber, currentPhase) ??
    `https://wa.me/27749442626?text=${encodeURIComponent(
      buildTimelineWhatsAppMessage(currentPhase)
    )}`;

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const progressPercentage = (activeIndex / (ROADMAP_PHASES.length - 1)) * 100;

  return (
    <div
      className={`emergence-timeline rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#070a09] [.emergence-theme-light_&]:bg-white text-white [.emergence-theme-light_&]:text-[#09111e] p-6 sm:p-8 relative overflow-hidden shadow-2xl ${className}`}
      data-testid="emergence-timeline"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Project Delivery Roadmap"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-transparent [.emergence-theme-light_&]:from-sky-600 [.emergence-theme-light_&]:via-amber-600" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 pb-5 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 [.emergence-theme-light_&]:bg-amber-600" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500 [.emergence-theme-light_&]:bg-amber-600" />
            </span>
            <span className="text-xs uppercase tracking-widest text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold">
              PREDICTABLE 5-STEP DELIVERY
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white [.emergence-theme-light_&]:text-[#09111e]">
            How Your Project Moves From Idea to Launch
          </h3>
          <p className="text-sm text-white/65 [.emergence-theme-light_&]:text-[#334155] mt-1.5 max-w-2xl leading-relaxed">
            Every project follows five clear stages. At the end of each stage, we review the work together so you stay in full control of quality, timing, and budget.
          </p>
        </div>
        <div className="self-start sm:self-auto px-3.5 py-1.5 rounded-full border border-amber-500/30 [.emergence-theme-light_&]:border-amber-600/30 bg-amber-500/10 [.emergence-theme-light_&]:bg-amber-50 text-[11px] tracking-wider text-amber-400 [.emergence-theme-light_&]:text-[#b45309] font-bold whitespace-nowrap">
          STEP 0{activeIndex + 1} OF 05
        </div>
      </div>

      {/* Desktop Horizontal Stepper Rail (≥768px) */}
      <div className="hidden md:block mb-10">
        <div
          role="tablist"
          aria-label="Roadmap Stepper"
          className="relative flex items-center justify-between"
        >
          {/* Connecting Rail Track */}
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-white/10 [.emergence-theme-light_&]:bg-slate-200 z-0">
            <div
              className="h-full bg-gradient-to-r from-[#13d9d1] to-[#f7d760] [.emergence-theme-light_&]:from-[#0284c7] [.emergence-theme-light_&]:to-[#b45309] transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Stepper Nodes */}
          {ROADMAP_PHASES.map((phase, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={phase.id}
                role="tab"
                id={`phase-tab-${phase.id}`}
                data-testid={`phase-step-btn-${index}`}
                aria-selected={isActive}
                aria-controls={`phase-panel-${phase.id}`}
                onClick={() => selectPhase(index)}
                type="button"
                className="relative z-10 flex flex-col items-center group focus:outline-none cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border text-sm font-extrabold transition-all duration-200 ${
                    isActive
                      ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1] [.emergence-theme-light_&]:bg-[#0284c7] text-[#050909] [.emergence-theme-light_&]:text-white shadow-[0_0_20px_rgba(19,217,209,0.4)] ring-4 ring-[#13d9d1]/20 [.emergence-theme-light_&]:ring-[#0284c7]/20'
                      : isCompleted
                      ? 'border-teal-400/50 [.emergence-theme-light_&]:border-sky-500/50 bg-[#091211] [.emergence-theme-light_&]:bg-sky-50 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]'
                      : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#070a09] [.emergence-theme-light_&]:bg-white text-white/40 [.emergence-theme-light_&]:text-slate-400 hover:border-white/30 [.emergence-theme-light_&]:hover:border-slate-300 hover:text-white [.emergence-theme-light_&]:hover:text-black'
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : phase.stepNumber}
                </div>
                <div className="text-center mt-2">
                  <span
                    className={`block text-[11px] uppercase tracking-wider font-bold ${
                      isActive
                        ? 'text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]'
                        : 'text-white/45 [.emergence-theme-light_&]:text-slate-500'
                    }`}
                  >
                    {phase.timeframe}
                  </span>
                  <span
                    className={`block text-xs font-bold mt-0.5 max-w-[185px] leading-snug line-clamp-2 text-balance ${
                      isActive
                        ? 'text-white [.emergence-theme-light_&]:text-[#09111e]'
                        : 'text-white/60 [.emergence-theme-light_&]:text-slate-600'
                    }`}
                  >
                    {phase.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Stepper Selector (<768px fallback) */}
      <div className="md:hidden flex overflow-x-auto gap-2 pb-4 mb-6 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 scrollbar-none">
        {ROADMAP_PHASES.map((phase, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={phase.id}
              onClick={() => selectPhase(index)}
              className={`flex-shrink-0 px-3.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e]'
                  : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white text-white/55 [.emergence-theme-light_&]:text-slate-600'
              }`}
            >
              <span
                className={
                  isActive
                    ? 'text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold'
                    : 'text-white/45 [.emergence-theme-light_&]:text-slate-400'
                }
              >
                Step 0{index + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Phase Drill-Down Panel */}
      <motion.div
        key={currentPhase.id}
        id={`phase-panel-${currentPhase.id}`}
        role="tabpanel"
        aria-labelledby={`phase-tab-${currentPhase.id}`}
        initial={{ opacity: reduceMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
        className="rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#090d0c] [.emergence-theme-light_&]:bg-slate-50 p-6 mb-8"
      >
          {/* Phase Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 pb-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs uppercase tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold">
                  {currentPhase.phase} · {currentPhase.timeframe}
                </span>
                <span className="text-xs text-white/30 [.emergence-theme-light_&]:text-slate-400">
                  •
                </span>
                <span className="text-[11px] uppercase tracking-wider text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold">
                  {currentPhase.statusBadge}
                </span>
              </div>
              <h4 className="text-2xl font-bold text-white [.emergence-theme-light_&]:text-[#09111e] tracking-tight">
                {currentPhase.title}
              </h4>
            </div>
            <div className="text-[11px] text-white/60 [.emergence-theme-light_&]:text-slate-600 rounded-full border border-white/10 [.emergence-theme-light_&]:border-slate-200 px-3.5 py-1.5 self-start md:self-auto font-semibold">
              {currentPhase.telemetryBadge}
            </div>
          </div>

          {/* Core Objectives Banner */}
          <div className="rounded-xl border-l-2 border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-white/[0.02] [.emergence-theme-light_&]:bg-white p-4 mb-6">
            <span className="text-[11px] uppercase tracking-widest text-white/50 [.emergence-theme-light_&]:text-slate-500 block mb-1 font-bold">
              WHAT WE FOCUS ON IN THIS STEP
            </span>
            <p className="text-sm font-medium text-white/90 [.emergence-theme-light_&]:text-[#09111e] leading-relaxed">
              {currentPhase.coreObjectives}
            </p>
          </div>

          {/* Deliverables & Promise Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Deliverables (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs text-white/55 [.emergence-theme-light_&]:text-slate-500 uppercase tracking-wider block pb-2 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 font-bold">
                WHAT YOU RECEIVE AT THIS STAGE ({currentPhase.deliverables.length})
              </span>
              <div className="space-y-2.5">
                {currentPhase.deliverables.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.01] [.emergence-theme-light_&]:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded flex items-center justify-center border border-teal-500/40 [.emergence-theme-light_&]:border-sky-600/40 text-teal-400 [.emergence-theme-light_&]:text-[#0284c7] bg-teal-500/10 [.emergence-theme-light_&]:bg-sky-50 shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span className="text-sm text-white/90 [.emergence-theme-light_&]:text-[#09111e] font-medium">
                        {item}
                      </span>
                    </div>
                    <span className="text-[11px] text-white/45 [.emergence-theme-light_&]:text-slate-500 font-medium shrink-0 ml-2">
                      Included
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sign-Off Promise & Lead (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Sign-Off Promise Card */}
              <div className="p-4 rounded-xl border border-amber-500/30 [.emergence-theme-light_&]:border-amber-600/30 bg-amber-500/5 [.emergence-theme-light_&]:bg-amber-50/70">
                <div className="flex items-center gap-2 mb-2 text-amber-400 [.emergence-theme-light_&]:text-[#b45309] text-xs font-bold tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>OUR PROMISE BEFORE MOVING FORWARD</span>
                </div>
                <p className="text-xs text-white/85 [.emergence-theme-light_&]:text-[#334155] leading-relaxed">
                  {currentPhase.governanceGate}
                </p>
                <div className="mt-3 pt-2 border-t border-amber-500/20 [.emergence-theme-light_&]:border-amber-600/20 text-[11px] text-amber-400/80 [.emergence-theme-light_&]:text-[#b45309]/90">
                  We review and confirm this together before starting the next step.
                </div>
              </div>

              {/* Stage Lead */}
              <div className="p-4 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white">
                <div className="flex items-center gap-2 mb-1.5 text-white/55 [.emergence-theme-light_&]:text-slate-500 text-xs font-bold tracking-wider">
                  <Users className="w-3.5 h-3.5" />
                  <span>WHO LEADS THIS STAGE</span>
                </div>
                <p className="text-sm font-bold text-white [.emergence-theme-light_&]:text-[#09111e] mt-1 leading-relaxed">
                  {currentPhase.squadRole}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      {/* Action Rail: WhatsApp CTA + Prev/Next Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
        <a
          href={whatsappUrl}
          onClick={handleWhatsAppClick}
          className="emergence-button emergence-button--whatsapp rounded-xl flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#25d366] text-[#050909] hover:bg-[#20ba5a] transition-colors cursor-pointer shadow-lg"
          data-testid="whatsapp-timeline-cta"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Inquire about {currentPhase.phase} via WhatsApp</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </a>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => selectPhase(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="p-3 rounded-xl border border-white/15 [.emergence-theme-light_&]:border-slate-300 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-100 text-white/70 [.emergence-theme-light_&]:text-slate-700 hover:text-white [.emergence-theme-light_&]:hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            aria-label="Previous Phase"
            data-testid="timeline-prev-btn"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-white/55 [.emergence-theme-light_&]:text-slate-600 px-2 font-bold">
            {currentPhase.stepNumber} / 05
          </span>
          <button
            type="button"
            onClick={() => selectPhase(activeIndex + 1)}
            disabled={activeIndex === ROADMAP_PHASES.length - 1}
            className="p-3 rounded-xl border border-white/15 [.emergence-theme-light_&]:border-slate-300 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-100 text-white/70 [.emergence-theme-light_&]:text-slate-700 hover:text-white [.emergence-theme-light_&]:hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            aria-label="Next Phase"
            data-testid="timeline-next-btn"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmergenceTimeline;
