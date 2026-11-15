import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Layers,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { normalizeWhatsAppNumber, USD_BENCHMARK_RATE } from '../types/emergence';

interface HeadcountOption {
  headcount: number;
  label: string;
  hint: string;
}

interface HoursOption {
  hoursPerWeek: number;
  label: string;
  hint: string;
}

interface ValueDriverOption {
  id: string;
  label: string;
  hourlyValueZar: number;
  standardBuildZar: number;
  typicalBuildZar: number;
  summary: string;
}

interface ComparisonRow {
  criterion: string;
  sainpse: string;
  agency: string;
  inHouse: string;
}

const HEADCOUNT_OPTIONS: HeadcountOption[] = [
  { headcount: 15, label: '15 Team Members', hint: 'Focused department' },
  { headcount: 40, label: '40 Team Members', hint: 'Mid-market business' },
  { headcount: 85, label: '85 Team Members', hint: 'Multi-branch company' },
  { headcount: 150, label: '150+ Team Members', hint: 'Enterprise scale' },
];

const HOURS_OPTIONS: HoursOption[] = [
  { hoursPerWeek: 2.5, label: '2.5 hrs / week saved', hint: 'Light admin relief' },
  { hoursPerWeek: 5, label: '5 hrs / week saved', hint: 'Core process automation' },
  { hoursPerWeek: 8, label: '8 hrs / week saved', hint: 'Deep AI & system integration' },
];

const VALUE_DRIVERS: ValueDriverOption[] = [
  {
    id: 'admin-reporting',
    label: 'Automating Manual Admin & Reporting',
    hourlyValueZar: 420,
    standardBuildZar: 240000,
    typicalBuildZar: 24000,
    summary: 'Eliminate repetitive captures, reconciliations, and manual management reports.',
  },
  {
    id: 'customer-onboarding',
    label: 'Faster Customer Onboarding & Sales',
    hourlyValueZar: 580,
    standardBuildZar: 325000,
    typicalBuildZar: 32500,
    summary: 'Convert inquiries faster with self-service portals, automated approvals, and clean billing.',
  },
  {
    id: 'legacy-replacement',
    label: 'Replacing Slow Legacy Spreadsheets & Systems',
    hourlyValueZar: 510,
    standardBuildZar: 390000,
    typicalBuildZar: 39000,
    summary: 'Consolidate brittle spreadsheets and disconnected software into one dependable platform.',
  },
];

const DELIVERY_COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Time to First Working Version',
    sainpse: '2–4 Weeks',
    agency: '3–5 Months',
    inHouse: '4–6 Months to Hire',
  },
  {
    criterion: 'Software & IP Rights',
    sainpse: '100% Client-Owned from Day 1',
    agency: 'Often Locked or Licensed',
    inHouse: '100% Client-Owned',
  },
  {
    criterion: 'Weekly Visibility & Control',
    sainpse: 'Live Weekly Demos & Sign-Off Gates',
    agency: 'Monthly Status Decks',
    inHouse: 'Requires Internal Management',
  },
  {
    criterion: 'Team Seniority',
    sainpse: 'Senior SA Architects & Specialists',
    agency: 'Pitched by Seniors, Built by Juniors',
    inHouse: 'Varies by Recruiting Budget',
  },
  {
    criterion: 'Post-Launch Handover',
    sainpse: 'Full Team Training & Zero Lock-In',
    agency: 'Ongoing Retainer Dependency',
    inHouse: 'Key-Person Turnover Risk',
  },
];

function formatZAR(val: number): string {
  return `R ${val.toLocaleString('en-US')}`;
}

function formatUSD(val: number): string {
  return `$${val.toLocaleString('en-US')}`;
}

/**
 * Interactive Business Value, Payback & Delivery Comparison Simulator.
 */
export function EmergenceRoiSimulator({ className = '' }: { className?: string }) {
  const [headcount, setHeadcount] = useState<number>(40);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(5);
  const [driverId, setDriverId] = useState<string>('customer-onboarding');
  const reduceMotion = useReducedMotion();

  const activeDriver = useMemo(
    () => VALUE_DRIVERS.find((d) => d.id === driverId) ?? VALUE_DRIVERS[1],
    [driverId]
  );

  const metrics = useMemo(() => {
    const annualHours = Math.round(headcount * hoursPerWeek * 48);
    const annualValueZar = Math.round((annualHours * activeDriver.hourlyValueZar) / 1000) * 1000;
    const annualValueUsd = Math.round(annualValueZar / USD_BENCHMARK_RATE / 100) * 100;
    const rawPayback = (activeDriver.typicalBuildZar / annualValueZar) * 12;
    const paybackMonths = Math.max(0.2, Math.min(9.5, Number(rawPayback.toFixed(1))));
    const rawMultiplier = (annualValueZar * 3) / activeDriver.typicalBuildZar;
    const threeYearMultiplier = Math.max(2.1, Number(rawMultiplier.toFixed(1)));

    return {
      annualHours,
      annualValueZar,
      annualValueUsd,
      paybackMonths,
      threeYearMultiplier,
    };
  }, [headcount, hoursPerWeek, activeDriver]);

  const rawPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '27749442626';
  const normalizedPhone = normalizeWhatsAppNumber(rawPhone);
  const targetPhone = /^27\d{9}$/.test(normalizedPhone) ? normalizedPhone : '27749442626';

  const whatsappMessage = [
    'Hello Sainpse Emergence — I modelled an operational ROI case on your site:',
    '',
    `• Team Size Impacted: ${headcount === 150 ? '150+' : headcount} Team Members`,
    `• Time Reclaimed: ${hoursPerWeek} hrs / week per person`,
    `• Primary Value Driver: ${activeDriver.label}`,
    `• Annual Hours Reclaimed: ${metrics.annualHours.toLocaleString('en-US')} hrs / yr`,
    `• Estimated Annual Value: ${formatZAR(metrics.annualValueZar)} ZAR (~${formatUSD(metrics.annualValueUsd)} USD)`,
    `• Estimated Payback Window: ${metrics.paybackMonths} months (${metrics.threeYearMultiplier}x 3-year return)`,
    '',
    'Let us review how quickly we could realize these savings in our business.',
    '',
    'Source: sainpse.co.za/emergence#roi',
  ].join('\n');

  const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`w-full space-y-10 ${className}`.trim()}
      data-testid="emergence-roi-simulator"
    >
      {/* Top Interactive Simulator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Controls (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-5 rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200/90 bg-[#080e0d]/95 [.emergence-theme-light_&]:bg-white p-6 shadow-xl">
          {/* Control 1: Team Size Impacted */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]" />
                <span>01. Team Size Impacted</span>
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-[#0284c7]/30 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                {headcount === 150 ? '150+ People' : `${headcount} People`}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {HEADCOUNT_OPTIONS.map((opt) => {
                const isSelected = headcount === opt.headcount;
                return (
                  <button
                    key={opt.headcount}
                    type="button"
                    onClick={() => setHeadcount(opt.headcount)}
                    aria-pressed={isSelected}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                        : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50/70 text-white/75 [.emergence-theme-light_&]:text-slate-700 hover:border-white/25 [.emergence-theme-light_&]:hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-xs font-bold leading-snug">{opt.label}</span>
                    <span className="block text-[11px] text-white/50 [.emergence-theme-light_&]:text-slate-500 mt-1">
                      {opt.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Control 2: Time Reclaimed Per Person */}
          <div className="pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]" />
                <span>02. Time Reclaimed Per Person</span>
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-[#f7d760]/30 [.emergence-theme-light_&]:border-[#b45309]/30 bg-[#f7d760]/10 [.emergence-theme-light_&]:bg-amber-50 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                {hoursPerWeek} hrs / wk
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {HOURS_OPTIONS.map((opt) => {
                const isSelected = hoursPerWeek === opt.hoursPerWeek;
                return (
                  <button
                    key={opt.hoursPerWeek}
                    type="button"
                    onClick={() => setHoursPerWeek(opt.hoursPerWeek)}
                    aria-pressed={isSelected}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                        : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50/70 text-white/75 [.emergence-theme-light_&]:text-slate-700 hover:border-white/25 [.emergence-theme-light_&]:hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-xs font-bold">{opt.label}</span>
                    <span className="block text-[11px] text-white/50 [.emergence-theme-light_&]:text-slate-500 mt-1">
                      {opt.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Control 3: Primary Value Driver */}
          <div className="pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]" />
                <span>03. Primary Value Driver</span>
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {VALUE_DRIVERS.map((driver) => {
                const isSelected = driverId === driver.id;
                return (
                  <button
                    key={driver.id}
                    type="button"
                    onClick={() => setDriverId(driver.id)}
                    aria-pressed={isSelected}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e] ring-1 ring-[#13d9d1] [.emergence-theme-light_&]:ring-[#0284c7]'
                        : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50/70 text-white/80 [.emergence-theme-light_&]:text-slate-700 hover:border-white/25 [.emergence-theme-light_&]:hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold">{driver.label}</span>
                      <span className="block text-xs text-white/55 [.emergence-theme-light_&]:text-slate-500 mt-1">
                        {driver.summary}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1] [.emergence-theme-light_&]:bg-[#0284c7] text-[#050909] [.emergence-theme-light_&]:text-white'
                          : 'border-white/20 [.emergence-theme-light_&]:border-slate-300'
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Executive Output Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-sky-200 bg-gradient-to-br from-[#0b1715] via-[#070f0e] to-[#0a0f14] [.emergence-theme-light_&]:from-white [.emergence-theme-light_&]:via-sky-50/40 [.emergence-theme-light_&]:to-slate-50 p-6 shadow-2xl">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>PROJECTED BUSINESS IMPACT</span>
              </span>
              <span className="text-[11px] font-bold text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                48 Working Weeks / Yr
              </span>
            </div>

            <motion.div
              key={`${metrics.annualValueZar}-${metrics.paybackMonths}`}
              initial={reduceMotion ? false : { opacity: 0.7, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-5"
            >
              <span className="block text-xs uppercase tracking-wider text-white/55 [.emergence-theme-light_&]:text-slate-500 font-bold">
                Estimated Annual Business Value
              </span>
              <div
                className="text-3xl sm:text-4xl font-extrabold text-white [.emergence-theme-light_&]:text-[#09111e] tracking-tight mt-1"
                data-testid="roi-annual-value"
              >
                {formatZAR(metrics.annualValueZar)}
                <span className="text-xs font-semibold text-white/50 [.emergence-theme-light_&]:text-slate-500 ml-2">
                  ZAR / yr
                </span>
              </div>
              <p className="text-xs text-white/60 [.emergence-theme-light_&]:text-slate-600 mt-1">
                Approx. {formatUSD(metrics.annualValueUsd)} USD / year in reclaimed productivity &amp; faster execution
              </p>
              <div className="mt-3 inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-lg border border-amber-400/25 [.emergence-theme-light_&]:border-amber-600/25 bg-amber-400/10 [.emergence-theme-light_&]:bg-amber-50 text-[11px]">
                <span className="font-bold text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] uppercase tracking-wider">
                  AADD (-90%) Benchmark:
                </span>
                <del className="text-white/45 [.emergence-theme-light_&]:text-slate-400">
                  {formatZAR(activeDriver.standardBuildZar)}
                </del>
                <strong className="text-white [.emergence-theme-light_&]:text-[#09111e]">
                  {formatZAR(activeDriver.typicalBuildZar)} est. build
                </strong>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3 mt-6">
              <div className="p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.03] [.emergence-theme-light_&]:bg-white">
                <span className="block text-[10px] uppercase tracking-wider font-bold text-white/50 [.emergence-theme-light_&]:text-slate-500">
                  Hours Reclaimed
                </span>
                <strong
                  className="block text-base font-extrabold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] mt-1"
                  data-testid="roi-annual-hours"
                >
                  {metrics.annualHours.toLocaleString('en-US')} hrs / yr
                </strong>
              </div>

              <div className="p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.03] [.emergence-theme-light_&]:bg-white">
                <span className="block text-[10px] uppercase tracking-wider font-bold text-white/50 [.emergence-theme-light_&]:text-slate-500">
                  Est. Payback Window
                </span>
                <strong
                  className="block text-base font-extrabold text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] mt-1"
                  data-testid="roi-payback-window"
                >
                  {metrics.paybackMonths} Months
                </strong>
              </div>

              <div className="p-3.5 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.03] [.emergence-theme-light_&]:bg-white">
                <span className="block text-[10px] uppercase tracking-wider font-bold text-white/50 [.emergence-theme-light_&]:text-slate-500">
                  3-Year Value Multiplier
                </span>
                <strong
                  className="block text-base font-extrabold text-emerald-400 [.emergence-theme-light_&]:text-emerald-700 mt-1"
                  data-testid="roi-multiplier"
                >
                  {metrics.threeYearMultiplier}x Return
                </strong>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
            <p className="text-xs text-white/60 [.emergence-theme-light_&]:text-slate-600 leading-relaxed">
              Conservative benchmark based on 48 active work weeks/year and weighted South African specialist efficiency rates.
            </p>
            <a
              href={whatsappUrl}
              onClick={handleWhatsAppClick}
              data-testid="whatsapp-roi-cta"
              className="emergence-button emergence-button--whatsapp rounded-xl w-full flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#25d366] text-[#050909] hover:bg-[#20ba5a] transition-all cursor-pointer shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Review This Business Case on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Side-by-Side Delivery Model Comparison Table */}
      <div className="rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#080d0c]/95 [.emergence-theme-light_&]:bg-white overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]" />
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e]">
              Why Leaders Choose Sainpse Emergence Over Traditional Options
            </h3>
          </div>
          <span className="text-xs font-semibold text-white/55 [.emergence-theme-light_&]:text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]" />
            <span>Senior Execution · Full IP Ownership</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-white/10 [.emergence-theme-light_&]:border-slate-200 text-[11px] uppercase tracking-wider text-white/55 [.emergence-theme-light_&]:text-slate-500">
                <th className="py-3.5 px-6 font-bold">Executive Criterion</th>
                <th className="py-3.5 px-6 font-extrabold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] bg-[#13d9d1]/[0.06] [.emergence-theme-light_&]:bg-sky-50/70">
                  Sainpse Emergence
                </th>
                <th className="py-3.5 px-6 font-bold">Traditional Agency</th>
                <th className="py-3.5 px-6 font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>In-House Hiring</span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 [.emergence-theme-light_&]:divide-slate-200 text-xs sm:text-sm">
              {DELIVERY_COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="hover:bg-white/[0.02] [.emergence-theme-light_&]:hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-6 font-bold text-white [.emergence-theme-light_&]:text-[#09111e]">
                    {row.criterion}
                  </td>
                  <td className="py-4 px-6 font-bold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0369a1] bg-[#13d9d1]/[0.05] [.emergence-theme-light_&]:bg-sky-50/50">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>{row.sainpse}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-white/65 [.emergence-theme-light_&]:text-slate-600">
                    {row.agency}
                  </td>
                  <td className="py-4 px-6 text-white/65 [.emergence-theme-light_&]:text-slate-600">
                    {row.inHouse}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmergenceRoiSimulator;
