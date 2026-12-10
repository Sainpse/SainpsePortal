import React, { useEffect, useState, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Zap,
  TrendingUp,
  ShieldCheck,
  Target,
  Check,
  ArrowRight,
  MessageCircle,
  Sliders,
} from 'lucide-react';
import {
  COMMERCIAL_MODULES,
  type CommercialModule,
  type ConfiguratorModuleId,
  buildConfiguratorWhatsAppUrl,
  buildConfiguratorWhatsAppMessage,
  normalizeWhatsAppNumber,
} from '../types/emergence';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  BrainCircuit,
  Zap,
  TrendingUp,
  ShieldCheck,
  Target,
};

export interface EmergenceConfiguratorProps {
  className?: string;
  initialModuleId?: ConfiguratorModuleId;
  activeModuleId?: ConfiguratorModuleId | null;
  onSelectModule?: (module: CommercialModule) => void;
  onOpenCalculator?: () => void;
}

export function EmergenceConfigurator({
  className = '',
  initialModuleId = 'rapid-prototyping',
  activeModuleId = null,
  onSelectModule,
  onOpenCalculator,
}: EmergenceConfiguratorProps) {
  const [selectedId, setSelectedId] = useState<ConfiguratorModuleId>(initialModuleId);
  const [selectedDeliverables, setSelectedDeliverables] = useState<Record<string, boolean>>({});
  const [customNotes, setCustomNotes] = useState('');
  const reduceMotion = useReducedMotion();
  const notesId = useId();

  useEffect(() => {
    if (activeModuleId) {
      setSelectedId(activeModuleId);
      setSelectedDeliverables({});
    }
  }, [activeModuleId]);

  const activeModule =
    COMMERCIAL_MODULES.find((m) => m.id === selectedId) ?? COMMERCIAL_MODULES[1];

  const handleModuleSelect = (module: CommercialModule) => {
    setSelectedId(module.id);
    setSelectedDeliverables({});
    onSelectModule?.(module);
  };

  const toggleDeliverable = (item: string) => {
    setSelectedDeliverables((prev) => ({
      ...prev,
      [item]: prev[item] === false ? true : false,
    }));
  };

  const activeDeliverablesList = activeModule.deliverables.filter(
    (item) => selectedDeliverables[item] !== false
  );

  const rawPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '27749442626';
  const whatsappNumber = normalizeWhatsAppNumber(rawPhone) || '27749442626';
  const whatsappUrl =
    buildConfiguratorWhatsAppUrl(whatsappNumber, {
      module: activeModule,
      checkedDeliverables: activeDeliverablesList,
      customNotes,
    }) ??
    `https://wa.me/27749442626?text=${encodeURIComponent(
      buildConfiguratorWhatsAppMessage({
        module: activeModule,
        checkedDeliverables: activeDeliverablesList,
        customNotes,
      })
    )}`;

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleScrollToCalculator = () => {
    if (onOpenCalculator) {
      onOpenCalculator();
    } else {
      document.querySelector('#calculator')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <div
      className={`emergence-configurator rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#070a09] [.emergence-theme-light_&]:bg-white text-white [.emergence-theme-light_&]:text-[#09111e] p-6 sm:p-8 relative overflow-hidden shadow-2xl ${className}`}
      data-testid="emergence-configurator"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-transparent [.emergence-theme-light_&]:from-sky-600 [.emergence-theme-light_&]:via-amber-600" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 pb-5 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 [.emergence-theme-light_&]:bg-sky-600" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500 [.emergence-theme-light_&]:bg-sky-600" />
            </span>
            <span className="text-xs uppercase tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold">
              INTERACTIVE SCOPE BUILDER
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white [.emergence-theme-light_&]:text-[#09111e]">
            Choose a Solution Package &amp; Customize Your Scope
          </h3>
          <p className="text-sm text-white/65 [.emergence-theme-light_&]:text-[#334155] mt-1.5 max-w-2xl leading-relaxed">
            Select a package below to see what is included. You can check or uncheck deliverables to match your needs before chatting with us.
          </p>
        </div>
        <div className="self-start sm:self-auto px-3.5 py-1.5 rounded-full border border-teal-500/30 [.emergence-theme-light_&]:border-sky-600/30 bg-teal-500/10 [.emergence-theme-light_&]:bg-sky-50 text-[11px] tracking-wider text-teal-400 [.emergence-theme-light_&]:text-[#0284c7] font-bold whitespace-nowrap">
          100% TAILORED TO YOU
        </div>
      </div>

      {/* 5-Module Selector Tabs / Cards Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8"
        role="tablist"
        aria-label="Solution Packages"
      >
        {COMMERCIAL_MODULES.map((module, idx) => {
          const isSelected = module.id === selectedId;
          const Icon = ICON_MAP[module.iconName] || BrainCircuit;
          return (
            <button
              key={module.id}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`module-panel-${module.id}`}
              id={`module-tab-${module.id}`}
              onClick={() => handleModuleSelect(module)}
              type="button"
              className={`relative flex flex-col text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 shadow-[0_0_20px_rgba(19,217,209,0.12)] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                  : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50 hover:border-white/30 [.emergence-theme-light_&]:hover:border-slate-300 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-3">
                <span className="text-[11px] font-semibold tracking-wider text-white/45 [.emergence-theme-light_&]:text-slate-500">
                  0{idx + 1}
                </span>
                <span className="text-[10px] uppercase px-2 py-0.5 rounded-full border border-white/10 [.emergence-theme-light_&]:border-slate-300 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-semibold">
                  {module.categoryPill}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2.5">
                <div
                  className={`p-2 rounded-lg ${
                    isSelected
                      ? 'text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] bg-[#13d9d1]/20 [.emergence-theme-light_&]:bg-sky-100'
                      : 'text-white/60 [.emergence-theme-light_&]:text-slate-600 bg-white/[0.04] [.emergence-theme-light_&]:bg-slate-200/60'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <h4 className="font-bold text-sm text-white [.emergence-theme-light_&]:text-[#09111e] tracking-tight mb-1 leading-snug">
                {module.label}
              </h4>
              <p className="text-xs text-white/55 [.emergence-theme-light_&]:text-slate-600 mt-auto pt-1">
                {module.deliverables.length} included deliverables
              </p>
            </button>
          );
        })}
      </div>

      {/* Module Drill-Down Detail Panel */}
      <motion.div
        key={activeModule.id}
        id={`module-panel-${activeModule.id}`}
        role="tabpanel"
        aria-labelledby={`module-tab-${activeModule.id}`}
        initial={{ opacity: reduceMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
        className="rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#090d0c] [.emergence-theme-light_&]:bg-slate-50/80 p-6 mb-8"
      >
          {/* Panel Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 pb-4 mb-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] block font-bold mb-1">
                {activeModule.telemetryBadge}
              </span>
              <h4 className="text-xl font-bold text-white [.emergence-theme-light_&]:text-[#09111e] tracking-tight">
                {activeModule.eyebrow}
              </h4>
              <p className="text-sm text-white/75 [.emergence-theme-light_&]:text-[#334155] mt-1.5 max-w-2xl leading-relaxed">
                {activeModule.description}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs shrink-0">
              <span className="text-white/50 [.emergence-theme-light_&]:text-slate-500 font-semibold uppercase tracking-wider">TYPICAL TIMELINE:</span>
              <span className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold rounded-lg border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-[#0284c7]/30 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 px-3 py-1.5">
                {activeModule.timeline}
              </span>
            </div>
          </div>

          {/* Deliverables & Squad Two-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Key Deliverables (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white/55 [.emergence-theme-light_&]:text-slate-500 pb-2 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200">
                <span>INCLUDED DELIVERABLES</span>
                <span>STATUS</span>
              </div>
              <div className="space-y-2.5">
                {activeModule.deliverables.map((item) => {
                  const isChecked = selectedDeliverables[item] !== false;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleDeliverable(item)}
                      className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isChecked
                          ? 'border-white/15 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.03] [.emergence-theme-light_&]:bg-white text-white [.emergence-theme-light_&]:text-[#09111e]'
                          : 'border-white/5 [.emergence-theme-light_&]:border-slate-200/50 bg-transparent text-white/40 [.emergence-theme-light_&]:text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                            isChecked
                              ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1] [.emergence-theme-light_&]:bg-[#0284c7] text-[#050909] [.emergence-theme-light_&]:text-white'
                              : 'border-white/20 [.emergence-theme-light_&]:border-slate-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-sm font-medium min-w-0">{item}</span>
                      </div>
                      <span className="text-[11px] tracking-wider text-teal-400 [.emergence-theme-light_&]:text-sky-700 font-bold shrink-0 ml-2">
                        {isChecked ? '[INCLUDED]' : '[OPTIONAL]'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Squad Architecture & Delivery Stance (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white">
                <span className="text-[11px] uppercase tracking-wider text-white/55 [.emergence-theme-light_&]:text-slate-500 block mb-2 font-bold">
                  YOUR DEDICATED PROJECT TEAM
                </span>
                <p className="text-sm font-bold text-white [.emergence-theme-light_&]:text-[#09111e] mb-3 leading-relaxed">
                  {activeModule.squad}
                </p>
                <div className="pt-3 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200 text-xs text-white/65 [.emergence-theme-light_&]:text-slate-600 space-y-1.5">
                  <p>• Senior South African specialists working directly with you</p>
                  <p>• Weekly progress updates and live demos you can test</p>
                  <p>• Direct communication via WhatsApp, email, or video call</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-teal-500/20 [.emergence-theme-light_&]:border-sky-600/30 bg-teal-500/5 [.emergence-theme-light_&]:bg-sky-50">
                <span className="text-[11px] uppercase tracking-wider text-teal-400 [.emergence-theme-light_&]:text-sky-700 block mb-1.5 font-bold">
                  OUR OWNERSHIP PROMISE
                </span>
                <p className="text-xs text-white/80 [.emergence-theme-light_&]:text-[#334155] leading-relaxed">
                  100% Client-Owned Intellectual Property: You own 100% of the code, designs, and systems we build for your business.
                </p>
              </div>
            </div>
          </div>

          {/* Operational Notes Input */}
          <div className="mt-6 pt-5 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
            <label
              htmlFor={notesId}
              className="text-xs uppercase tracking-wider text-white/70 [.emergence-theme-light_&]:text-slate-700 block mb-2 font-bold"
            >
              Custom Scoping Notes or Constraints (Optional):
            </label>
            <textarea
              id={notesId}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="e.g. Existing AWS environment, POPIA compliance requirement, or tight go-live date..."
              rows={2}
              className="w-full rounded-xl bg-[#050909] [.emergence-theme-light_&]:bg-white border border-white/15 [.emergence-theme-light_&]:border-slate-300 p-3.5 text-sm text-white [.emergence-theme-light_&]:text-[#09111e] placeholder-white/35 [.emergence-theme-light_&]:placeholder-slate-400 focus:border-[#13d9d1] [.emergence-theme-light_&]:focus:border-[#0284c7] focus:outline-none"
            />
          </div>
        </motion.div>

      {/* Action CTA Cluster */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
        <a
          href={whatsappUrl}
          onClick={handleWhatsAppClick}
          className="emergence-button emergence-button--whatsapp rounded-xl flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#25d366] text-[#050909] hover:bg-[#20ba5a] transition-all cursor-pointer shadow-lg"
          data-testid="whatsapp-configurator-cta"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Discuss This Scope on WhatsApp</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </a>

        <button
          type="button"
          onClick={handleScrollToCalculator}
          className="rounded-xl flex items-center justify-center gap-2 px-5 py-3.5 border border-white/15 [.emergence-theme-light_&]:border-slate-300 bg-white/[0.03] [.emergence-theme-light_&]:bg-slate-100 text-white/85 [.emergence-theme-light_&]:text-slate-800 hover:text-white [.emergence-theme-light_&]:hover:text-black text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          data-testid="jump-to-calculator-cta"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Estimate Budget in Calculator</span>
        </button>
      </div>
    </div>
  );
}

export default EmergenceConfigurator;
