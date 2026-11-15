import { useSearchParams, Link } from 'react-router-dom';
import JoinInstituteFlow from '@/components/JoinInstituteFlow';
import { ApplicationsPausedCard } from '@/components/ApplicationsPausedCard';
import {
  INSTITUTE_APPLICATIONS_OPEN,
  getMembershipTier,
  type MembershipTierId,
} from '@/data/membershipTiers';

export default function Join({ forceOpenFlow = false }: { forceOpenFlow?: boolean }) {
  const [searchParams] = useSearchParams();
  const tierParam = searchParams.get('tier');
  const matchedTier = getMembershipTier(tierParam);
  const initialTier: MembershipTierId | '' = matchedTier ? matchedTier.id : '';
  const showFlow = forceOpenFlow || INSTITUTE_APPLICATIONS_OPEN;

  return (
    <div className="join-page min-h-screen bg-[#070a09] text-white" data-testid="join-institute-page">
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 text-white hover:text-[#13d9d1] transition-colors">
            <img src="/sainpse-logo.svg" alt="" className="w-7 h-7" />
            <span className="font-semibold tracking-tight text-sm uppercase">Sainpse Institute</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/emergence"
              className="text-xs font-mono uppercase tracking-wider text-white/70 hover:text-[#13d9d1] transition-colors"
            >
              Emergence Studio
            </Link>
            <Link
              to="/"
              className="px-3.5 py-1.5 border border-white/15 text-xs font-mono uppercase tracking-wider text-white/85 hover:border-[#13d9d1] hover:text-[#13d9d1] transition-colors"
            >
              Member Sign In
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {showFlow ? (
          <JoinInstituteFlow mode="page" initialTier={initialTier} />
        ) : (
          <div className="max-w-2xl mx-auto border border-[#13d9d1]/30 bg-gradient-to-br from-[#0c1110] to-[#070808] p-6 sm:p-10 shadow-2xl">
            <ApplicationsPausedCard showCloseButton={false} />
          </div>
        )}
      </main>
    </div>
  );
}
