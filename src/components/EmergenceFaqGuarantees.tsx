import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Copy,
  FileCheck2,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';

interface GuaranteeCard {
  number: string;
  title: string;
  body: string;
  icon: typeof KeyRound;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const GUARANTEE_CARDS: GuaranteeCard[] = [
  {
    number: '01 · Full Asset Ownership',
    title: 'Your business owns the asset from day one',
    body: 'Every repository, database schema, cloud account, and model weight belongs to your company from day one.',
    icon: KeyRound,
  },
  {
    number: '02 · Milestone Sign-Off Control',
    title: 'Inspect real software before approving what comes next',
    body: 'We work in clear weekly steps. You review working software before approving the next stage.',
    icon: FileCheck2,
  },
  {
    number: '03 · POPIA & Enterprise Confidentiality',
    title: 'South African data privacy built in from the start',
    body: 'Strict NDA protection, South African POPIA-aligned data handling, and secure access controls by default.',
    icon: Lock,
  },
  {
    number: '04 · Clean Handover & Zero Lock-In',
    title: 'Your team is empowered, never held hostage',
    body: 'We document everything and train your internal staff so you are never held hostage by a vendor.',
    icon: ShieldCheck,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-aadd',
    question: 'Why are service prices 90% lower under the AI-Assisted Development Discount (AADD)?',
    answer:
      'Advances in AI-assisted coding, automated verification harnesses, and research pipelines from our Augmented Intelligence lab have dramatically compressed engineering boilerplate and delivery hours. For the next 6 months (Nov 2026 – May 2027), we are passing 90% of that cost reduction directly to clients while keeping Principal South African architects leading every scope, security check, and milestone.',
  },
  {
    id: 'faq-ip',
    question: 'Who owns the software, source code, and intellectual property?',
    answer:
      'You do — 100%. Everything we design, write, and configure for your organization sits in repositories and cloud infrastructure owned by your business. There are no licensing fees or hidden proprietary lock-in clauses.',
  },
  {
    id: 'faq-budget',
    question: 'How do you keep budgets predictable and avoid scope creep?',
    answer:
      'Before full engineering begins, we lock a written blueprint with concrete deliverables, clear acceptance criteria, and a transparent South African Rand estimate. Every Friday you see working progress, and we confirm each milestone with you before moving forward.',
  },
  {
    id: 'faq-team',
    question: 'Can Sainpse work alongside our existing internal IT or operations team?',
    answer:
      'Yes. Most clients partner with us to accelerate senior capability alongside their internal IT, finance, or operations leads. We integrate smoothly into your workflows, transfer knowledge openly, and train your staff thoroughly before handover.',
  },
  {
    id: 'faq-popia',
    question: 'How do you handle POPIA compliance and sensitive company data?',
    answer:
      'We sign strict confidentiality agreements up front, follow South African POPIA principles by design, apply role-based access and encryption controls, and deploy inside your preferred secure cloud or private environment so sensitive records never leave your control.',
  },
  {
    id: 'faq-postlaunch',
    question: 'What happens after our product or system launches?',
    answer:
      'You choose what fits your business best. You receive full documentation, clean source code, and team training to run independently — or you can keep our senior specialists on a flexible support and improvement cadence as your needs evolve.',
  },
];

const EXECUTIVE_SUMMARY_TEXT = [
  'SAINPSE EMERGENCE — EXECUTIVE OVERVIEW',
  'Technology, Advisory & Applied AI · South Africa',
  '',
  'CORE CAPABILITIES:',
  '• Custom Software & Platforms: Reliable web, mobile, and legacy modernization.',
  '• Technology Direction & Advisory: Clear blueprints, workflow streamlining, and risk reduction.',
  '• Data Science & Practical AI: Executive visibility dashboards and safe automation.',
  '',
  'COMMERCIAL GUARANTEES:',
  '1. 100% Client-Owned Code, Data & Intellectual Property from Day 1',
  '2. Weekly Working Progress Demos & Formal Milestone Sign-Off Control',
  '3. South African POPIA-Aligned Security & NDA Confidentiality',
  '4. Full Staff Training, Documentation & Zero Vendor Lock-In',
  '',
  'PRICING & TIMELINES:',
  '6-Month AI-Assisted Development Discount (AADD): 90% off standard ZAR rates (e.g. R14,000–R17,000 MVP builds vs. R144,000–R175,000 standard; 2–4 weeks first version).',
  '',
  'DIRECT SENIOR TEAM CONTACT:',
  'WhatsApp Direct: +27 74 944 2626 (https://wa.me/27749442626)',
  'Web: sainpse.co.za/emergence',
].join('\n');

/**
 * Executive Risk-Reversal Guarantees & Interactive FAQ section content.
 */
export function EmergenceFaqGuarantees({ className = '' }: { className?: string }) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleToggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const handleCopySummary = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EXECUTIVE_SUMMARY_TEXT);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div
      className={`w-full space-y-12 ${className}`.trim()}
      data-testid="emergence-faq-guarantees"
    >
      {/* 4 Executive Risk-Reversal Guarantee Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {GUARANTEE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.number}
              className="group relative rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#080f0e]/95 [.emergence-theme-light_&]:bg-white p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#13d9d1]/45 [.emergence-theme-light_&]:hover:border-[#0284c7]/45 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                    {card.number}
                  </span>
                  <span className="w-9 h-9 rounded-xl border border-[#13d9d1]/25 [.emergence-theme-light_&]:border-sky-200 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 flex items-center justify-center text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-white [.emergence-theme-light_&]:text-[#09111e] leading-snug">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-white/68 [.emergence-theme-light_&]:text-slate-600 leading-relaxed">
                  {card.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Executive FAQ + Copy Summary Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#080e0d]/95 [.emergence-theme-light_&]:bg-white p-6 space-y-5 shadow-xl">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
              EXECUTIVE BRIEFING
            </span>
            <h3 className="text-xl font-extrabold text-white [.emergence-theme-light_&]:text-[#09111e] mt-2 leading-tight">
              Sharing this internally with directors or finance?
            </h3>
            <p className="text-sm text-white/65 [.emergence-theme-light_&]:text-slate-600 mt-3 leading-relaxed">
              Copy a concise, plain-English overview of our delivery model, commercial guarantees, and direct WhatsApp contact to paste into an email or board pack.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            data-testid="copy-executive-summary-btn"
            className="w-full rounded-xl border border-[#13d9d1]/50 [.emergence-theme-light_&]:border-[#0284c7]/45 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 hover:bg-[#13d9d1]/20 [.emergence-theme-light_&]:hover:bg-sky-100 text-white [.emergence-theme-light_&]:text-[#09111e] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400 [.emergence-theme-light_&]:text-emerald-600" />
                <span>Copied to clipboard ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]" />
                <span>Copy Executive Summary to Clipboard</span>
              </>
            )}
          </button>
        </div>

        <div className="lg:col-span-8 rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#080e0d]/95 [.emergence-theme-light_&]:bg-white divide-y divide-white/10 [.emergence-theme-light_&]:divide-slate-200 overflow-hidden shadow-xl">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => handleToggleFaq(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] [.emergence-theme-light_&]:hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="text-xs font-extrabold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-base font-bold text-white [.emergence-theme-light_&]:text-[#09111e] leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-white/60 [.emergence-theme-light_&]:text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`${item.id}-panel`}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pl-14 text-sm text-white/70 [.emergence-theme-light_&]:text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default EmergenceFaqGuarantees;
