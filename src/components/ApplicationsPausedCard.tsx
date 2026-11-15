import { ArrowRight, Clock, Lock, Sparkles } from 'lucide-react';
import { Link, useInRouterContext } from 'react-router-dom';

interface ApplicationsPausedCardProps {
  onClose?: () => void;
  showCloseButton?: boolean;
}

export function ApplicationsPausedCard({
  onClose,
  showCloseButton = true,
}: ApplicationsPausedCardProps) {
  const inRouter = useInRouterContext();

  const emergenceLinkProps = {
    className:
      'inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#13d9d1] text-[#03110f] text-xs font-bold uppercase tracking-wider hover:bg-[#5cece6] transition-colors',
  };

  return (
    <div className="join-paused-card" data-testid="applications-paused-notice">
      <div className="application-modal__eyebrow">
        <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
        Sainpse Institute · Intake Paused
      </div>

      <div className="flex items-start gap-4 mt-2">
        <div className="w-11 h-11 shrink-0 border border-amber-400/35 bg-amber-400/10 flex items-center justify-center text-amber-300">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h2 id="application-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            We do not accept applications at the moment.
          </h2>
          <p className="text-sm text-white/70 leading-relaxed mt-3 max-w-xl">
            Membership intake for the Sainpse Institute is temporarily paused while we finalize our new tier, verification, and partner workflows.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 border border-white/10 bg-white/[0.03] flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-[#13d9d1] shrink-0 mt-0.5" />
          <div>
            <strong className="block text-white font-semibold">Existing Members</strong>
            <span className="text-white/60 mt-0.5 block">
              Use your issued Member ID on the Institute gate to unlock private routes.
            </span>
          </div>
        </div>
        <div className="p-3.5 border border-[#13d9d1]/25 bg-[#13d9d1]/[0.06] flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#13d9d1] shrink-0 mt-0.5" />
          <div>
            <strong className="block text-white font-semibold">Open for Commercial Work</strong>
            <span className="text-white/65 mt-0.5 block">
              Sainpse Emergence is open for custom software, AI, and automation builds.
            </span>
          </div>
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        {inRouter ? (
          <Link to="/emergence" onClick={onClose} {...emergenceLinkProps}>
            <span>Explore Sainpse Emergence</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <a href="/emergence" onClick={onClose} {...emergenceLinkProps}>
            <span>Explore Sainpse Emergence</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        )}

        {showCloseButton && onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 border border-white/15 text-white/85 text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-colors"
          >
            Close
          </button>
        ) : null}
      </div>
    </div>
  );
}
