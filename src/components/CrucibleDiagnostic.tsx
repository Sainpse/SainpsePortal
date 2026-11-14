import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, ArrowRight, Check, Sliders, Cpu } from 'lucide-react';

interface CrucibleDiagnosticProps {
  onApply: () => void;
}

export default function CrucibleDiagnostic({ onApply }: CrucibleDiagnosticProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [proofScore, setProofScore] = useState(85);
  const [candorScore, setCandorScore] = useState(78);
  const [agencyScore, setAgencyScore] = useState(90);
  const [trustScore, setTrustScore] = useState(82);

  const aggregateScore = Math.round((proofScore + candorScore + agencyScore + trustScore) / 4);

  return (
    <div className="crucible-diagnostic mt-8 border border-white/10 bg-[#090b0b] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-rose-300 block font-bold">
            // INTERACTIVE ADMISSION DIAGNOSTIC
          </span>
          <h3 className="text-xl font-black uppercase tracking-tight text-white mt-1">
            Simulate Your Crucible Pressure Profile
          </h3>
          <p className="text-xs text-white/60 mt-1 max-w-xl">
            Sainpse does not evaluate credentials or social capital. Calibration is based on four operational pressure parameters.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="signal-button text-xs py-2 px-4 self-start sm:self-auto flex items-center gap-2"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>{isOpen ? 'Collapse Calibration' : 'Open Diagnostic'}</span>
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6 pt-2"
        >
          {/* Sliders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 01 Operating Proof */}
            <div className="p-4 border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-white/70 uppercase">01 / Operating Service Proof</span>
                <span className="text-teal-400 font-bold">{proofScore}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={proofScore}
                onChange={(e) => setProofScore(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer h-1.5 bg-white/10"
              />
              <span className="text-[10px] text-white/40 font-mono block mt-2">
                Demonstrated cash-flow or technical capability offered at reciprocal discount.
              </span>
            </div>

            {/* 02 Candor under heat */}
            <div className="p-4 border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-white/70 uppercase">02 / Candor Under Heat</span>
                <span className="text-rose-300 font-bold">{candorScore}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={candorScore}
                onChange={(e) => setCandorScore(Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer h-1.5 bg-white/10"
              />
              <span className="text-[10px] text-white/40 font-mono block mt-2">
                Ability to navigate radical Socratic contradiction without defensiveness.
              </span>
            </div>

            {/* 03 Grey-Zone Judgment */}
            <div className="p-4 border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-white/70 uppercase">03 / Grey-Zone Agency</span>
                <span className="text-amber-300 font-bold">{agencyScore}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={agencyScore}
                onChange={(e) => setAgencyScore(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-1.5 bg-white/10"
              />
              <span className="text-[10px] text-white/40 font-mono block mt-2">
                Decision quality and coalition formation under non-linear constraints.
              </span>
            </div>

            {/* 04 Unanimous Trust Standard */}
            <div className="p-4 border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-white/70 uppercase">04 / Veto Resilience</span>
                <span className="text-teal-300 font-bold">{trustScore}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={trustScore}
                onChange={(e) => setTrustScore(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer h-1.5 bg-white/10"
              />
              <span className="text-[10px] text-white/40 font-mono block mt-2">
                Trust dense enough to survive a single founding steward veto without friction.
              </span>
            </div>
          </div>

          {/* Diagnostic Result Banner */}
          <div className="p-5 border border-teal-500/30 bg-teal-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-center sm:text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 block">
                  ESTIMATED SELECTION SIGNAL
                </span>
                <div className="text-3xl font-black font-mono text-white tracking-tight">
                  {aggregateScore}% <span className="text-xs font-normal text-teal-300 font-mono">/ OPTIMAL ADMISSION MATCH</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-white/60">
                RECOMMENDED ENTRY: <strong className="text-amber-300">{aggregateScore > 84 ? 'PARTNER / STEWARD' : 'ASSOCIATE'}</strong>
              </span>
              <button
                type="button"
                onClick={onApply}
                className="signal-button text-xs py-2 px-4 flex items-center gap-2"
              >
                <span>Submit Signal Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
