import React, { useState, useMemo, useEffect, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MessageCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  Bot,
  Cloud,
  Zap,
  TrendingUp,
  Sliders,
  Check,
} from 'lucide-react';
import {
  CALCULATOR_PRESETS,
  TIMELINE_OPTIONS,
  SQUAD_OPTIONS,
  COMPLEXITY_OPTIONS,
  ADDON_OPTIONS,
  AADD_CAMPAIGN_NAME,
  AADD_CAMPAIGN_WINDOW,
  BASE_ENGINEER_WEEK_RATE_ZAR,
  STANDARD_ENGINEER_WEEK_RATE_ZAR,
  calculateProjectEstimate,
  buildCalculatorWhatsAppMessage,
  buildCalculatorWhatsAppUrl,
  normalizeWhatsAppNumber,
  type CalculatorPreset,
  type CalculatorState,
  type CalculationOutputs,
} from '../types/emergence';

export interface EmergenceCalculatorProps {
  className?: string;
  initialWeeks?: number;
  initialSpecialists?: number;
  initialComplexity?: number;
  initialAddons?: string[];
  onSimulationChange?: (state: CalculatorState, outputs: CalculationOutputs) => void;
}

const ADDON_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'ci-cd': Cloud,
  telemetry: Layers,
  security: ShieldCheck,
  'ai-agent': Bot,
};

export function EmergenceCalculator({
  className = '',
  initialWeeks = 8,
  initialSpecialists = 4,
  initialComplexity = 1.35,
  initialAddons = ['ci-cd', 'security'],
  onSimulationChange,
}: EmergenceCalculatorProps) {
  const [weeks, setWeeks] = useState<number>(initialWeeks);
  const [specialists, setSpecialists] = useState<number>(initialSpecialists);
  const [complexity, setComplexity] = useState<number>(initialComplexity);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(initialAddons);
  const [activePresetId, setActivePresetId] = useState<string>('production-scale');

  const reduceMotion = useReducedMotion();
  const timelineInputId = useId();

  const currentState: CalculatorState = useMemo(
    () => ({
      weeks,
      specialists,
      complexity,
      selectedAddons,
    }),
    [weeks, specialists, complexity, selectedAddons]
  );

  const outputs: CalculationOutputs = useMemo(() => {
    return calculateProjectEstimate(currentState);
  }, [currentState]);

  useEffect(() => {
    onSimulationChange?.(currentState, outputs);
  }, [currentState, outputs, onSimulationChange]);

  const applyPreset = (preset: CalculatorPreset) => {
    setWeeks(preset.weeks);
    setSpecialists(preset.specialists);
    setComplexity(preset.complexity);
    setSelectedAddons(preset.addons);
    setActivePresetId(preset.id);
  };

  const handleWeeksChange = (newWeeks: number) => {
    const numeric = Number(newWeeks);
    const clamped = Number.isFinite(numeric) ? Math.max(4, Math.min(24, numeric)) : 8;
    setWeeks(clamped);
    setActivePresetId('');
  };

  const handleSpecialistsChange = (newSpecialists: number) => {
    setSpecialists(newSpecialists);
    setActivePresetId('');
  };

  const handleComplexityChange = (newComplexity: number) => {
    setComplexity(newComplexity);
    setActivePresetId('');
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
    setActivePresetId('');
  };

  const formatZAR = (val: number) => `R ${val.toLocaleString('en-US')}`;
  const formatUSD = (val: number) => `$${val.toLocaleString('en-US')}`;

  const currentSquadOption = SQUAD_OPTIONS.find((s) => s.specialists === specialists);

  const rawPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '27749442626';
  const whatsappNumber = normalizeWhatsAppNumber(rawPhone) || '27749442626';
  const whatsappUrl =
    buildCalculatorWhatsAppUrl(whatsappNumber, { state: currentState, outputs }) ??
    `https://wa.me/27749442626?text=${encodeURIComponent(
      buildCalculatorWhatsAppMessage({ state: currentState, outputs })
    )}`;

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`emergence-calculator rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#070a09] [.emergence-theme-light_&]:bg-white text-white [.emergence-theme-light_&]:text-[#09111e] p-6 sm:p-8 relative overflow-hidden shadow-2xl ${className}`}
      data-testid="emergence-calculator"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 via-teal-400 to-transparent [.emergence-theme-light_&]:from-amber-600 [.emergence-theme-light_&]:via-sky-600" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 pb-5 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 [.emergence-theme-light_&]:bg-amber-600" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500 [.emergence-theme-light_&]:bg-amber-600" />
            </span>
            <span className="text-xs uppercase tracking-widest text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold">
              AADD CAMPAIGN ACTIVE · 90% OFF FOR 6 MONTHS
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white [.emergence-theme-light_&]:text-[#09111e]">
            Project Budget &amp; Timeline Estimator
          </h3>
          <p className="text-sm text-white/65 [.emergence-theme-light_&]:text-[#334155] mt-1.5 max-w-2xl leading-relaxed">
            Adjust the timeline, team size, and project needs below to compare standard pricing against our 6-month{' '}
            <a href="/aadd" className="underline decoration-[#13d9d1]/60 hover:text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-semibold">
              {AADD_CAMPAIGN_NAME}
            </a>{' '}
            in South African Rand (ZAR).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
          <span className="px-3 py-1.5 rounded-full bg-white/[0.04] [.emergence-theme-light_&]:bg-slate-100 border border-white/10 [.emergence-theme-light_&]:border-slate-200 text-white/75 [.emergence-theme-light_&]:text-slate-700 text-[11px] uppercase tracking-wider font-semibold">
            <del className="opacity-60 mr-1.5">R{STANDARD_ENGINEER_WEEK_RATE_ZAR.toLocaleString('en-US')}/wk</del>
            R{BASE_ENGINEER_WEEK_RATE_ZAR.toLocaleString('en-US')}/wk
          </span>
          <a
            href="/aadd"
            className="px-3 py-1.5 rounded-full bg-amber-400/15 [.emergence-theme-light_&]:bg-amber-50 border border-amber-400/40 [.emergence-theme-light_&]:border-amber-600/40 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] text-[11px] uppercase tracking-wider font-bold hover:bg-amber-400/25 transition-colors"
          >
            AADD · -90% ({AADD_CAMPAIGN_WINDOW})
          </a>
        </div>
      </div>

      {/* Preset Scenarios Selector Rail */}
      <div className="mb-8 p-4 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <span className="text-xs uppercase tracking-wider text-white/75 [.emergence-theme-light_&]:text-slate-700 font-bold flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]" />
            COMMON PROJECT STARTING POINTS:
          </span>
          <span className="text-xs text-white/50 [.emergence-theme-light_&]:text-slate-500">
            Choose a typical project size to fill in the estimator
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CALCULATOR_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#f7d760] [.emergence-theme-light_&]:border-[#b45309] bg-[#f7d760]/10 [.emergence-theme-light_&]:bg-amber-50 ring-1 ring-[#f7d760] [.emergence-theme-light_&]:ring-[#b45309]'
                    : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white hover:border-white/30 [.emergence-theme-light_&]:hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5 gap-2">
                  <span className="text-sm font-bold text-white [.emergence-theme-light_&]:text-[#09111e]">
                    {preset.name}
                  </span>
                  <span className="text-[10px] uppercase px-2 py-0.5 rounded-full border border-white/10 [.emergence-theme-light_&]:border-slate-300 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold shrink-0">
                    {preset.badge}
                  </span>
                </div>
                <p className="text-xs text-white/60 [.emergence-theme-light_&]:text-slate-600 leading-snug">
                  {preset.description}
                </p>
                <div className="flex items-center gap-2 mt-2.5 text-[11px] font-medium text-white/45 [.emergence-theme-light_&]:text-slate-500">
                  <span>{preset.weeks} Weeks</span>
                  <span>•</span>
                  <span>{preset.specialists} Specialists</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Estimator: Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Estimator Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Project Timeline (Weeks) */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#090d0c] [.emergence-theme-light_&]:bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <label
                htmlFor={timelineInputId}
                className="text-xs uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] font-bold flex items-center gap-2"
              >
                <span className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">01.</span>
                PROJECT TIMELINE
              </label>
              <span className="text-xs font-bold rounded-lg text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] px-2.5 py-1 border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-[#0284c7]/30 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50">
                {weeks} WEEKS
              </span>
            </div>

            {/* Timeline Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {TIMELINE_OPTIONS.map((opt) => {
                const isSelected = opt.weeks === weeks;
                return (
                  <button
                    key={opt.weeks}
                    type="button"
                    onClick={() => handleWeeksChange(opt.weeks)}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                        : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white text-white/65 [.emergence-theme-light_&]:text-slate-600 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[11px] text-white/50 [.emergence-theme-light_&]:text-slate-500 truncate mt-0.5">
                      {opt.sublabel}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Range Slider */}
            <div className="space-y-1">
              <input
                id={timelineInputId}
                type="range"
                role="slider"
                min={4}
                max={24}
                step={4}
                value={weeks}
                onChange={(e) => handleWeeksChange(Number(e.target.value))}
                aria-label="Sprint timeline weeks"
                aria-valuemin={4}
                aria-valuemax={24}
                aria-valuenow={weeks}
                aria-valuetext={`${weeks} weeks`}
                className="w-full h-2 bg-white/10 [.emergence-theme-light_&]:bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#13d9d1] [.emergence-theme-light_&]:accent-[#0284c7]"
              />
              <div className="flex justify-between text-[11px] text-white/45 [.emergence-theme-light_&]:text-slate-500 pt-1">
                <span>4 Weeks (First Version)</span>
                <span>8 Weeks</span>
                <span>16 Weeks</span>
                <span>24 Weeks (Full Rollout)</span>
              </div>
            </div>
          </div>

          {/* 2. Dedicated Team Size */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#090d0c] [.emergence-theme-light_&]:bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] font-bold flex items-center gap-2">
                <span className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">02.</span>
                DEDICATED TEAM SIZE
              </span>
              <span className="text-xs font-bold rounded-lg text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] px-2.5 py-1 border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-[#0284c7]/30 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50">
                {specialists} SPECIALISTS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
              {SQUAD_OPTIONS.map((opt) => {
                const isSelected = opt.specialists === specialists;
                return (
                  <button
                    key={opt.specialists}
                    type="button"
                    onClick={() => handleSpecialistsChange(opt.specialists)}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                        : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white text-white/65 [.emergence-theme-light_&]:text-slate-600 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[11px] text-white/50 [.emergence-theme-light_&]:text-slate-500 mt-0.5">
                      {opt.tierName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Team Roles Callout */}
            {currentSquadOption && (
              <div className="p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white text-xs space-y-1.5">
                <span className="text-[11px] uppercase tracking-wider text-white/55 [.emergence-theme-light_&]:text-slate-500 block font-bold">
                  INCLUDED ROLES:
                </span>
                {currentSquadOption.roles.map((role, idx) => (
                  <div
                    key={idx}
                    className="text-xs text-white/85 [.emergence-theme-light_&]:text-slate-700 flex items-center gap-2"
                  >
                    <span className="text-teal-400 [.emergence-theme-light_&]:text-sky-600 font-bold">•</span>
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Project Scope & Complexity */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#090d0c] [.emergence-theme-light_&]:bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] font-bold flex items-center gap-2">
                <span className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">03.</span>
                PROJECT SCOPE &amp; COMPLEXITY
              </span>
              <span className="text-xs font-bold rounded-lg text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] px-2.5 py-1 border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-[#0284c7]/30 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50">
                {complexity}X MULTIPLIER
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {COMPLEXITY_OPTIONS.map((opt) => {
                const isSelected = Math.abs(opt.multiplier - complexity) < 0.01;
                return (
                  <button
                    key={opt.multiplier}
                    type="button"
                    onClick={() => handleComplexityChange(opt.multiplier)}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                        : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white text-white/65 [.emergence-theme-light_&]:text-slate-600 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold">{opt.label}</span>
                      <span className="text-[11px] text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold">
                        {opt.multiplier}x
                      </span>
                    </div>
                    <p className="text-[11px] text-white/55 [.emergence-theme-light_&]:text-slate-500 leading-snug">
                      {opt.sublabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Optional Enhancements & Support */}
          <div className="p-4 sm:p-5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#090d0c] [.emergence-theme-light_&]:bg-slate-50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] font-bold flex items-center gap-2">
                <span className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">04.</span>
                OPTIONAL ENHANCEMENTS &amp; SUPPORT
              </span>
              <span className="text-xs text-white/50 [.emergence-theme-light_&]:text-slate-500 font-semibold">
                {selectedAddons.length} SELECTED
              </span>
            </div>

            <div className="space-y-2.5">
              {ADDON_OPTIONS.map((addon) => {
                const isSelected = selectedAddons.includes(addon.id);
                const Icon = ADDON_ICONS[addon.id] || Cloud;
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`w-full flex flex-col sm:flex-row sm:items-center sm:justify-between p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-white/20 [.emergence-theme-light_&]:border-slate-300 bg-white/[0.04] [.emergence-theme-light_&]:bg-white text-white [.emergence-theme-light_&]:text-[#09111e]'
                        : 'border-white/5 [.emergence-theme-light_&]:border-slate-200 bg-transparent text-white/45 [.emergence-theme-light_&]:text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                          isSelected
                            ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1] [.emergence-theme-light_&]:bg-[#0284c7] text-[#050909] [.emergence-theme-light_&]:text-white'
                            : 'border-white/20 [.emergence-theme-light_&]:border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <Icon className="w-4 h-4 text-white/60 [.emergence-theme-light_&]:text-slate-600 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold">{addon.label}</div>
                        <div className="text-[11px] text-white/45 [.emergence-theme-light_&]:text-slate-500 leading-snug mt-0.5">
                          {addon.deliverables}
                        </div>
                      </div>
                    </div>
                    <div className="text-left sm:text-right shrink-0 sm:ml-3 mt-2.5 sm:mt-0">
                      <del className="block text-[10px] text-white/40 [.emergence-theme-light_&]:text-slate-400 font-medium">
                        {addon.standardCostDescription}
                      </del>
                      <span className="text-xs text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold block">
                        {addon.costDescription}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Investment Readout (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Main Investment Readout Card */}
          <div className="rounded-xl border border-white/15 [.emergence-theme-light_&]:border-slate-300 bg-[#09100f] [.emergence-theme-light_&]:bg-slate-50 p-6 relative overflow-hidden shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs uppercase tracking-widest text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold">
                AADD INVESTMENT RANGE (90% OFF)
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-100 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0369a1] border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-sky-300">
                6-MO CAMPAIGN
              </span>
            </div>
            <div className="text-xs text-white/50 [.emergence-theme-light_&]:text-slate-500 mb-1" data-testid="calculator-before-range">
              <span>Before AADD: </span>
              <del className="font-semibold">
                {formatZAR(outputs.standardMinBudgetZAR)} – {formatZAR(outputs.standardMaxBudgetZAR)} ZAR
              </del>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white [.emergence-theme-light_&]:text-[#09111e] tracking-tight">
              {formatZAR(outputs.minBudgetZAR)} – {formatZAR(outputs.maxBudgetZAR)}
              <span className="text-xs text-white/50 [.emergence-theme-light_&]:text-slate-500 font-semibold ml-2">
                ZAR
              </span>
            </div>
            <div className="text-xs text-white/65 [.emergence-theme-light_&]:text-slate-600 mt-1.5">
              USD Guide: ~{formatUSD(outputs.minBudgetUSD)} – {formatUSD(outputs.maxBudgetUSD)} USD
              <span className="text-[11px] text-white/45 [.emergence-theme-light_&]:text-slate-500 ml-1.5">
                (approx. R18.50/$)
              </span>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200 grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white">
                <span className="text-[10px] uppercase tracking-wider text-white/50 [.emergence-theme-light_&]:text-slate-500 block font-bold">
                  FASTER DELIVERY
                </span>
                <span className="text-base font-extrabold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] mt-0.5 block">
                  {outputs.accelerationFactor.toFixed(1)}X VELOCITY
                </span>
                <span className="text-[11px] text-white/55 [.emergence-theme-light_&]:text-slate-500 block mt-0.5">
                  AI-assisted coding &amp; specs
                </span>
              </div>
              <div className="p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white">
                <span className="text-[10px] uppercase tracking-wider text-white/50 [.emergence-theme-light_&]:text-slate-500 block font-bold">
                  AADD CAMPAIGN SAVINGS
                </span>
                <span className="text-base font-extrabold text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] mt-0.5 block">
                  ~{formatZAR(outputs.capitalSavingsZAR)}
                </span>
                <span className="text-[11px] text-white/55 [.emergence-theme-light_&]:text-slate-500 block mt-0.5">
                  {outputs.aaddDiscountPercent}% AI efficiency discount
                </span>
              </div>
            </div>
          </div>

          {/* Transparent Breakdown Card */}
          <div className="p-5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white space-y-2.5 text-xs">
            <span className="text-[11px] uppercase tracking-wider text-white/55 [.emergence-theme-light_&]:text-slate-500 font-bold block pb-2 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200">
              HOW THIS ESTIMATE IS CALCULATED
            </span>
            <div className="flex justify-between gap-3 text-white/60 [.emergence-theme-light_&]:text-slate-500">
              <span>Standard Rate Subtotal (Was {formatZAR(STANDARD_ENGINEER_WEEK_RATE_ZAR)}/wk):</span>
              <del className="font-semibold shrink-0">
                {formatZAR(outputs.standardEstimateZAR)}
              </del>
            </div>
            <div className="flex justify-between gap-3 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
              <span>AI-Assisted Dev Discount (AADD -90%):</span>
              <span className="font-bold shrink-0">
                -{formatZAR(outputs.standardEstimateZAR - outputs.calculatedEstimateZAR)}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-white/75 [.emergence-theme-light_&]:text-slate-700 pt-1.5 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
              <span>Core Team Investment ({weeks} wks × {specialists} spec × {complexity}x):</span>
              <span className="font-bold text-white [.emergence-theme-light_&]:text-[#09111e] shrink-0">
                {formatZAR(outputs.squadCoreCostZAR)}
              </span>
            </div>
            {selectedAddons.length > 0 && (
              <>
                <div className="flex justify-between gap-3 text-white/75 [.emergence-theme-light_&]:text-slate-700">
                  <span>Optional Enhancements ({selectedAddons.length} selected · -90%):</span>
                  <span className="font-bold text-white [.emergence-theme-light_&]:text-[#09111e] shrink-0">
                    {formatZAR(outputs.addonTotalZAR)}
                  </span>
                </div>
                <div className="flex justify-between gap-3 text-white/75 [.emergence-theme-light_&]:text-slate-700">
                  <span>Combined AADD Subtotal:</span>
                  <span className="font-bold text-white [.emergence-theme-light_&]:text-[#09111e] shrink-0">
                    {formatZAR(outputs.calculatedEstimateZAR)}
                  </span>
                </div>
              </>
            )}
            <div className="flex justify-between gap-3 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] pt-2.5 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
              <span>Typical Planning Range (-5% / +15%):</span>
              <span className="font-bold shrink-0">
                {formatZAR(outputs.minBudgetZAR)} – {formatZAR(outputs.maxBudgetZAR)}
              </span>
            </div>
            <div className="pt-2 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200 flex items-center justify-between text-[11px]">
              <span className="text-white/55 [.emergence-theme-light_&]:text-slate-500">Wondering how 90% off works?</span>
              <a href="/aadd" className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold hover:underline">
                Read the AADD Campaign Brief →
              </a>
            </div>
          </div>

          {/* WhatsApp CTA Action */}
          <a
            href={whatsappUrl}
            onClick={handleWhatsAppClick}
            className="emergence-button emergence-button--whatsapp rounded-xl w-full flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-wider bg-[#25d366] text-[#050909] hover:bg-[#20ba5a] transition-all cursor-pointer shadow-lg"
            data-testid="whatsapp-calculator-cta"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Discuss This Estimate on WhatsApp</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </a>

          <div className="text-center text-xs text-white/50 [.emergence-theme-light_&]:text-slate-500">
            Direct WhatsApp chat with our senior team on +27 74 944 2626
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmergenceCalculator;
