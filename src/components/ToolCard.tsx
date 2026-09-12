import { motion } from 'framer-motion';
import { ArrowUpRight, Share2, Star, TrendingUp } from 'lucide-react';
import { Tool } from '../types/tools';
import { contentMeta } from '../types/content';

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
      className="tool-dossier"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
    >
      <div className="tool-dossier__top">
        <div className="tool-dossier__copy">
          <div className="tool-dossier__title">
            <h3>{tool.name}</h3>
            {tool.featured ? (
              <span className="tool-dossier__featured">
                Featured
              </span>
            ) : null}
          </div>
          <p>{tool.description}</p>
        </div>
        <button
          type="button"
          onClick={shareTool}
          className="tool-dossier__share"
          aria-label={`Share ${tool.name}`}
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      <span className="tool-dossier__status">{tool.url === '#' ? `${contentMeta.prototype.status} / seed dossier` : `${contentMeta.verified.status} / member record`}</span>

      {tool.tags?.length ? (
        <div className="tool-dossier__tags">
          {tool.tags.slice(0, 4).map((tag) => (
            <span key={tag}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="tool-dossier__footer">
        <div className="tool-dossier__metrics">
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
            className="tool-dossier__signal"
          >
            Signal
          </button>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-dossier__open"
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
