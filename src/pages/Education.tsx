import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  FlaskConical,
  Gavel,
  GraduationCap,
  Network,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const tracks = [
  {
    category: 'all',
    label: 'All tracks',
  },
  {
    category: 'tooling',
    label: 'Tooling',
  },
  {
    category: 'research',
    label: 'Research',
  },
  {
    category: 'governance',
    label: 'Governance',
  },
  {
    category: 'ecosystem',
    label: 'Ecosystem',
  },
];

const programs = [
  {
    title: 'Augmentation Operator Primer',
    category: 'tooling',
    duration: '4 weeks',
    format: 'Tool labs + field deployment',
    icon: Wrench,
    description: 'A practical pathway for members learning to deploy AI agents, workflow automations, and shared infrastructure without losing operational control.',
    outcomes: ['Map one workflow for augmentation', 'Ship a member-facing prototype', 'Document reusable deployment patterns'],
  },
  {
    title: 'Collective Intelligence Research Sprint',
    category: 'research',
    duration: '6 weeks',
    format: 'Open research cell',
    icon: FlaskConical,
    description: 'Members pool domain insight, data, and hypotheses into a lab sprint that can feed public research, APIs, or commercialization packages.',
    outcomes: ['Define a research question', 'Produce a shared evidence brief', 'Identify IP and data-sharing boundaries'],
  },
  {
    title: 'Adaptive Ethics & AI Oversight',
    category: 'governance',
    duration: '3 weeks',
    format: 'Scenario studio',
    icon: Gavel,
    description: 'A governance track for leaders who need ethical systems that mutate with AI capability while preserving accountability.',
    outcomes: ['Run grey-zone simulations', 'Draft escalation protocols', 'Codify reviewable oversight principles'],
  },
  {
    title: 'Network Strategy Council Lab',
    category: 'ecosystem',
    duration: '5 weeks',
    format: 'Member council rehearsal',
    icon: Network,
    description: 'A working group for Partner and Steward members learning to prioritize tools, resolve tensions, and convert conflict into network evolution.',
    outcomes: ['Design a co-project charter', 'Practice radical candor routines', 'Score ecosystem leverage opportunities'],
  },
  {
    title: 'Founder Crucible Preparation',
    category: 'governance',
    duration: '1 day intensive',
    format: 'Provocation gauntlet',
    icon: Sparkles,
    description: 'A compressed rehearsal for candidates facing the founding council path: nomination, provocation, simulation, and covenant.',
    outcomes: ['Clarify ambition and risk posture', 'Pressure-test moral fluidity', 'Practice high-trust dissent'],
  },
  {
    title: 'Member Service Exchange Design',
    category: 'ecosystem',
    duration: '2 weeks',
    format: 'Reciprocity design clinic',
    icon: BookOpenCheck,
    description: 'Members translate their core offering into discounted network value, delivery promises, and measurable reputation signals.',
    outcomes: ['Define discount mechanics', 'Set service-level expectations', 'Prepare a portal listing brief'],
  },
];

const Education = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPrograms = useMemo(() => {
    const term = searchQuery.toLowerCase();
    return programs.filter((program) => {
      const matchesSearch =
        program.title.toLowerCase().includes(term) ||
        program.description.toLowerCase().includes(term) ||
        program.outcomes.some((outcome) => outcome.toLowerCase().includes(term));
      const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#070808] text-snow">
      <div className="fixed inset-0 sainpse-grid opacity-45" aria-hidden="true" />
      <div className="fixed inset-0 bg-[linear-gradient(180deg,rgba(7,8,8,0.22),rgba(7,8,8,0.94)_58%)]" aria-hidden="true" />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-snow/75 transition hover:border-accent/40 hover:text-snow"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-black text-accent transition hover:bg-accent hover:text-[#03110f]"
          >
            Shared portal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>

        <section className="grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-2 text-xs font-black uppercase text-accent">
              <GraduationCap className="h-4 w-4" />
              Augmentation Tools & Education Unit
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-snow sm:text-6xl">
              Capacity-building for humans, businesses, and machines learning to co-create.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-snow/60">
              Education at Sainpse is not passive content. It is a deployment engine for tool literacy, research collaboration, adaptive ethics, and member-led co-development.
            </p>
          </div>

          <div className="border border-white/10 bg-[#101312] p-6">
            <BrainCircuit className="h-8 w-8 text-accent" />
            <p className="mt-5 text-xs font-black uppercase text-snow/40">Unit mandate</p>
            <p className="mt-3 text-2xl font-black leading-tight text-snow">
              Turn member capability into shared protocols, reusable toolkits, and co-design momentum.
            </p>
          </div>
        </section>

        <section className="sticky top-0 z-20 -mx-4 border-y border-white/10 bg-[#070808]/92 px-4 py-5 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-snow/40" />
              <input
                type="text"
                placeholder="Search programs, outcomes, or protocols"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-12 w-full rounded-md border border-white/10 bg-white/[0.04] pl-12 pr-12 text-snow outline-none transition placeholder:text-snow/40 focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-snow/50 hover:text-snow"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </label>

            <div className="flex flex-wrap gap-2">
              {tracks.map((track) => (
                <button
                  key={track.category}
                  type="button"
                  onClick={() => setSelectedCategory(track.category)}
                  className={`rounded-md border px-4 py-2 text-sm font-bold transition ${
                    selectedCategory === track.category
                      ? 'border-accent bg-accent text-[#03110f]'
                      : 'border-white/10 bg-white/[0.03] text-snow/70 hover:border-white/30 hover:text-snow'
                  }`}
                >
                  {track.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPrograms.map((program, index) => (
            <motion.article
              key={program.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="flex min-h-[28rem] flex-col border border-white/10 bg-[#101312] p-6"
            >
              <div className="flex items-start justify-between gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-white/10 bg-white/5">
                  <program.icon className="h-6 w-6 text-accent" />
                </div>
                <span className="rounded-md border border-white/10 px-3 py-2 text-[11px] font-black uppercase text-snow/40">
                  {program.duration}
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-black text-snow">{program.title}</h2>
              <p className="mt-2 text-xs font-black uppercase text-amber-200">{program.format}</p>
              <p className="mt-5 text-sm leading-6 text-snow/60">{program.description}</p>

              <div className="mt-auto border-t border-white/10 pt-5">
                <p className="text-xs font-black uppercase text-snow/40">Expected outputs</p>
                <ul className="mt-4 space-y-3">
                  {program.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3 text-sm leading-6 text-snow/70">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </section>

        {filteredPrograms.length === 0 ? (
          <div className="mt-10 border border-white/10 bg-[#101312] p-10 text-center">
            <p className="text-xl font-black text-snow">No programs matched this filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent/30 px-4 py-2 text-sm font-black text-accent hover:bg-accent hover:text-[#03110f]"
            >
              Reset education filters
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default Education;
