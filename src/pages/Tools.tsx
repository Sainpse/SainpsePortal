import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CircleDollarSign,
  DatabaseZap,
  LockKeyhole,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTools } from '../hooks/useTools';
import IconRenderer from '../components/IconRenderer';
import ToolCard from '../components/ToolCard';
import type { Category, ToolWithCategory } from '../types/tools';

const exchangeProtocol = [
  {
    title: 'Curate',
    body: 'Every listed resource is positioned as shared infrastructure for members, not a random directory.',
    icon: BadgeCheck,
  },
  {
    title: 'Exchange',
    body: 'The portal points members toward tools and services that can become discounted reciprocal value.',
    icon: Users,
  },
  {
    title: 'Compound',
    body: 'Usage, ratings, and project signals become inputs for reputation, grants, and co-development priorities.',
    icon: DatabaseZap,
  },
];

const fallbackCategories: Category[] = [
  {
    id: 'shared-infrastructure',
    title: 'Shared Infrastructure',
    icon: 'Network',
    description: 'Secure APIs, compute patterns, agent scaffolds, and deployment utilities members can reuse across co-projects.',
    order_field: 1,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'research-lab',
    title: 'Research Lab',
    icon: 'FlaskConical',
    description: 'Evidence briefs, data tooling, and open research assets that turn member insight into shared intelligence.',
    order_field: 2,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'services-exchange',
    title: 'Services Exchange',
    icon: 'Handshake',
    description: 'Member services prepared for discounted exchange, reputation feedback, and co-development matchmaking.',
    order_field: 3,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

const fallbackTools: ToolWithCategory[] = [
  {
    id: 'reputation-ledger',
    name: 'Reputation Ledger Prototype',
    description: 'A scoring model for contribution history, service reliability, mentorship, and co-project participation.',
    url: '#',
    category_id: 'shared-infrastructure',
    category: fallbackCategories[0],
    rating: { score: 4.8, votes: 34, last_updated: '2026-01-01T00:00:00.000Z' },
    tags: ['reputation', 'governance', 'members'],
    featured: true,
    downloads: 128,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'knowledge-api-kit',
    name: 'Knowledge API Kit',
    description: 'A member-ready schema for turning research outputs into queryable intelligence services.',
    url: '#',
    category_id: 'research-lab',
    category: fallbackCategories[1],
    rating: { score: 4.7, votes: 29, last_updated: '2026-01-01T00:00:00.000Z' },
    tags: ['research', 'api', 'data'],
    featured: true,
    downloads: 96,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'discount-contract-brief',
    name: 'Discount Contract Brief',
    description: 'A lightweight template for defining reciprocal service discounts, delivery expectations, and review cadence.',
    url: '#',
    category_id: 'services-exchange',
    category: fallbackCategories[2],
    rating: { score: 4.6, votes: 41, last_updated: '2026-01-01T00:00:00.000Z' },
    tags: ['services', 'contracts', 'exchange'],
    featured: false,
    downloads: 144,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  },
];

const Tools = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [password, setPassword] = useState('');
  const { tools, categories, isLoading, updateRating } = useTools();
  const navigate = useNavigate();
  const effectiveCategories = categories?.length ? categories : fallbackCategories;
  const effectiveTools = tools?.length ? tools : fallbackTools;

  const filteredTools = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return effectiveTools.filter((tool) => {
      const matchesSearch = tool.name.toLowerCase().includes(term) || tool.description.toLowerCase().includes(term);
      const matchesCategory = selectedCategory === 'All' || tool.category.title === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [effectiveTools, searchTerm, selectedCategory]);

  const featuredCount = effectiveTools.filter((tool) => tool.featured).length;

  const handleAuth = (event: React.FormEvent) => {
    event.preventDefault();
    if (password === '@Sainpse2222') {
      setShowAuthModal(false);
      setPassword('');
      navigate('/tools/admin');
      return;
    }
    alert('Invalid password');
  };

  return (
    <div className="min-h-screen bg-[#070808] text-snow">
      <div className="fixed inset-0 sainpse-grid opacity-50" aria-hidden="true" />
      <div className="fixed inset-0 bg-[linear-gradient(180deg,rgba(7,8,8,0.2),rgba(7,8,8,0.94)_62%)]" aria-hidden="true" />

      <AnimatePresence>
        {showAuthModal ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setShowAuthModal(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-md border border-white/10 bg-[#0d1110] p-6 shadow-2xl shadow-accent/10"
            >
              <div className="flex items-center gap-3">
                <LockKeyhole className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-black text-snow">Portal Steward Access</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-snow/60">
                Tool curation is an ecosystem function. Enter the steward passphrase to manage shared resources.
              </p>
              <form onSubmit={handleAuth} className="mt-6 space-y-4">
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter passphrase"
                  className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-snow outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                  autoFocus
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAuthModal(false)}
                    className="rounded-md border border-white/10 px-4 py-2 text-sm font-semibold text-snow/70 hover:bg-white/5 hover:text-snow"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-accent px-4 py-2 text-sm font-black text-[#03110f] hover:bg-[#6be7d4]"
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-snow/75 transition hover:border-accent/40 hover:text-snow"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-black text-accent transition hover:bg-accent hover:text-[#03110f]"
          >
            <Plus className="h-4 w-4" />
            Manage Portal
          </button>
        </nav>

        {isLoading ? (
          <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-amber-200/30 bg-amber-200/10 px-3 py-2 text-xs font-black uppercase text-amber-100">
            <Sparkles className="h-4 w-4" />
            Syncing live portal data. Showing institute defaults.
          </div>
        ) : null}

        <section className="grid gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-2 text-xs font-black uppercase text-accent">
              <SlidersHorizontal className="h-4 w-4" />
              Collaborative Business Services Portal
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-snow sm:text-6xl">
              Shared infrastructure for member-to-member advantage.
            </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-snow/60">
              This portal becomes the exchange surface for tools, trusted services, ratings, and reputation signals across the Sainpse network.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
              {[
              { label: 'Listed resources', value: `${effectiveTools.length}`, icon: Sparkles },
              { label: 'Curation domains', value: `${effectiveCategories.length}`, icon: ShieldCheck },
              { label: 'Featured signals', value: `${featuredCount}`, icon: BadgeCheck },
              { label: 'Exchange logic', value: 'Discount reciprocity', icon: CircleDollarSign },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/10 bg-[#0d1110]/80 p-5 backdrop-blur">
                <stat.icon className="h-5 w-5 text-accent" />
                <p className="mt-4 text-[11px] font-black uppercase text-snow/40">{stat.label}</p>
                <p className="mt-1 text-xl font-black text-snow">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {exchangeProtocol.map((item) => (
            <article key={item.title} className="border border-white/10 bg-[#101312] p-5">
              <item.icon className="h-5 w-5 text-amber-200" />
              <h2 className="mt-4 text-xl font-black text-snow">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-snow/60">{item.body}</p>
            </article>
          ))}
        </section>

        <section className="sticky top-0 z-20 -mx-4 mt-10 border-y border-white/10 bg-[#070808]/92 px-4 py-5 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-snow/40" />
              <input
                type="text"
                placeholder="Search member infrastructure"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="h-12 w-full rounded-md border border-white/10 bg-white/[0.04] pl-12 pr-4 text-snow outline-none transition placeholder:text-snow/40 focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {['All', ...effectiveCategories.map((category) => category.title)].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md border px-4 py-2 text-sm font-bold transition ${
                    selectedCategory === category
                      ? 'border-accent bg-accent text-[#03110f]'
                      : 'border-white/10 bg-white/[0.03] text-snow/70 hover:border-white/30 hover:text-snow'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5">
          {effectiveCategories.map((category) => {
            const categoryTools = filteredTools.filter((tool) => tool.category.id === category.id);
            if (categoryTools.length === 0) return null;

            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-white/10 bg-[#101312] p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-5 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md border border-white/10 bg-white/5 text-accent">
                      <IconRenderer name={category.icon} className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-snow">{category.title}</h2>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-snow/60">{category.description}</p>
                    </div>
                  </div>
                  <span className="w-fit rounded-md border border-white/10 px-3 py-2 text-xs font-black uppercase text-snow/50">
                    {categoryTools.length} resources
                  </span>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {categoryTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      onRate={(score) => {
                        if (tools?.length) {
                          updateRating.mutate({ toolId: tool.id, score });
                        }
                      }}
                    />
                  ))}
                </div>
              </motion.article>
            );
          })}

          {filteredTools.length === 0 ? (
            <div className="border border-white/10 bg-[#101312] p-10 text-center">
              <p className="text-xl font-black text-snow">No resources matched this filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent/30 px-4 py-2 text-sm font-black text-accent hover:bg-accent hover:text-[#03110f]"
              >
                Reset portal filters
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
};

export default Tools;
