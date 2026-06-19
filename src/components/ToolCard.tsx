import { motion } from 'framer-motion';
import { ArrowUpRight, Share2, Star, TrendingUp } from 'lucide-react';
import { Tool } from '../types/tools';

interface ToolCardProps {
  tool: Tool;
  onRate: (score: number) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onRate }) => {
  const shareTool = async () => {
    await navigator.share?.({
      title: tool.name,
      text: tool.description,
      url: tool.url,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex h-full flex-col border border-white/10 bg-[#070808] p-5 transition hover:border-accent/40 hover:bg-white/[0.03]"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-black text-snow">{tool.name}</h3>
            {tool.featured ? (
              <span className="rounded-md border border-amber-200/30 bg-amber-200/10 px-2 py-1 text-[10px] font-black uppercase text-amber-100">
                Featured
              </span>
            ) : null}
          </div>
          <p className="mt-3 text-sm leading-6 text-snow/60">{tool.description}</p>
        </div>
        <button
          type="button"
          onClick={shareTool}
          className="flex h-9 w-9 flex-none items-center justify-center rounded-md border border-white/10 text-snow/50 transition hover:border-accent/40 hover:text-accent"
          aria-label={`Share ${tool.name}`}
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      {tool.tags?.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {tool.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-md bg-white/[0.04] px-2 py-1 text-xs font-semibold text-snow/60">
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-5">
        <div className="flex items-center gap-3 text-sm text-snow/60">
          {tool.rating ? (
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-200 text-amber-200" />
              {tool.rating.score}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <TrendingUp className="h-4 w-4 text-accent" />
            {(tool.downloads ?? 0).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onRate(5)}
            className="rounded-md border border-white/10 px-3 py-2 text-xs font-black uppercase text-snow/60 transition hover:border-accent/40 hover:text-accent"
          >
            Signal
          </button>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-xs font-black uppercase text-[#03110f] transition hover:bg-[#6be7d4]"
          >
            Open
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default ToolCard;
