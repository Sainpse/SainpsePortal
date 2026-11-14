import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Orbit, ArrowRight, Activity, Terminal, Shield, Cpu, RefreshCw } from 'lucide-react';

interface SimulationPacket {
  id: string;
  source: string;
  target: string;
  metric: string;
  hash: string;
  status: 'PENDING' | 'FILTERED' | 'COMPOUNDING';
}

const simulationFlows = [
  {
    id: 'curation',
    label: 'Curation Protocol',
    source: 'Institute / Ethics Oversight',
    target: 'Emergence / Trusted Registry',
    metric: 'Zero-Noise Curation Verified',
    hash: '0x8F4A...21DE',
    description: 'Peer businesses filter commercial noise, validating operating integrity before network admission.',
    yieldRate: '99.4% Signal Integrity',
  },
  {
    id: 'research',
    label: 'Knowledge Commercialization',
    source: 'Institute / Research Lab',
    target: 'Emergence / Technology Stack',
    metric: 'Applied Model Scaffolding',
    hash: '0x3B99...E710',
    description: 'Laboratory breakthroughs in augmented agency are packaged into deployable APIs and agent scaffolds.',
    yieldRate: '3.8x Speed-to-Deployment',
  },
  {
    id: 'exchange',
    label: 'Reciprocal Services Exchange',
    source: 'Members / Operating Capacity',
    target: 'Emergence / Services Exchange',
    metric: 'Discounted Capability Swap',
    hash: '0x11C2...88A4',
    description: 'Member firms exchange mission-critical capabilities with mutual 20-40% discount reciprocity.',
    yieldRate: '42.6% Capital Efficiency',
  },
  {
    id: 'capital',
    label: 'Capital Loop & Upside Engine',
    source: 'Emergence / Capital Engine',
    target: 'Institute / Research Endowment',
    metric: 'Downstream IP Pool Yield',
    hash: '0x992B...CC41',
    description: 'Commercial upside flows back into the foundation endowment, funding unconstrained basic research.',
    yieldRate: '100% Perpetual Alignment',
  },
];

export default function EngineFlowSimulator() {
  const [activeFlowIndex, setActiveFlowIndex] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [packetHistory, setPacketHistory] = useState<SimulationPacket[]>([]);
  const activeFlow = simulationFlows[activeFlowIndex];

  const triggerSimulation = () => {
    setIsSimulating(true);
    const newPacket: SimulationPacket = {
      id: Math.random().toString(36).substring(7).toUpperCase(),
      source: activeFlow.source,
      target: activeFlow.target,
      metric: activeFlow.metric,
      hash: activeFlow.hash,
      status: 'COMPOUNDING',
    };

    setTimeout(() => {
      setPacketHistory((prev) => [newPacket, ...prev.slice(0, 3)]);
      setIsSimulating(false);
    }, 700);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFlowIndex((prev) => (prev + 1) % simulationFlows.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="engine-flow-simulator mt-12 border border-white/10 bg-[#070a09] p-6 sm:p-8">
      {/* HUD Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500" />
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-teal-400 block font-bold">
              // TELEMETRY SIMULATOR: DUAL-ENGINE ROUTING MATRIX
            </span>
            <span className="text-[11px] font-mono text-white/40">
              REAL-TIME INTERFACE BETWEEN CURATION & COMMERCIALIZATION
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerSimulation}
          disabled={isSimulating}
          className="signal-button text-xs py-2 px-4 self-start sm:self-auto flex items-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
          <span>{isSimulating ? 'Routing Packets...' : 'Pulse Telemetry'}</span>
        </button>
      </div>

      {/* Flow Selector Matrix */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
        {simulationFlows.map((flow, index) => {
          const isActive = activeFlowIndex === index;
          return (
            <button
              key={flow.id}
              onClick={() => setActiveFlowIndex(index)}
              className={`text-left p-3 border transition-all duration-200 ${
                isActive
                  ? 'border-teal-400 bg-teal-950/30 text-white shadow-[0_0_15px_rgba(56,173,169,0.2)]'
                  : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-teal-400/80">0{index + 1}</span>
                {isActive && <Activity className="w-3 h-3 text-teal-400" />}
              </div>
              <strong className="text-xs font-bold uppercase tracking-wide block truncate">
                {flow.label}
              </strong>
            </button>
          );
        })}
      </div>

      {/* Live Routing Schematic */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Source Engine */}
        <div className="lg:col-span-4 p-5 border border-white/10 bg-white/[0.02] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BrainCircuit className="w-4 h-4 text-teal-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                ORIGIN: NONPROFIT INSTITUTE
              </span>
            </div>
            <strong className="text-base text-white block mb-2 font-bold tracking-tight">
              {activeFlow.source}
            </strong>
            <p className="text-xs text-white/60 leading-relaxed">
              Integrity protocols, ethical curation, and open research ensure value originates from authentic capability.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[10px] text-white/40 flex items-center justify-between">
            <span>FILTER: ADAPTIVE_ETHICS</span>
            <span className="text-teal-400">PASSED</span>
          </div>
        </div>

        {/* Central Conduit / Highway */}
        <div className="lg:col-span-4 p-5 border border-teal-500/30 bg-teal-950/20 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-500/10 to-transparent animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-teal-400 uppercase mb-2">
            // SHARED REPUTATION BUS
          </span>
          <div className="flex items-center gap-2 text-white font-mono text-xs my-2">
            <span className="truncate max-w-[120px]">{activeFlow.hash}</span>
            <ArrowRight className="w-4 h-4 text-teal-400 animate-pulse" />
          </div>
          <span className="font-mono text-xs font-bold text-amber-300 px-3 py-1 bg-amber-400/10 border border-amber-400/20 mt-2">
            {activeFlow.yieldRate}
          </span>
        </div>

        {/* Destination Engine */}
        <div className="lg:col-span-4 p-5 border border-white/10 bg-white/[0.02] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Orbit className="w-4 h-4 text-amber-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                DESTINATION: EMERGENCE PLATFORM
              </span>
            </div>
            <strong className="text-base text-white block mb-2 font-bold tracking-tight">
              {activeFlow.target}
            </strong>
            <p className="text-xs text-white/60 leading-relaxed">
              Commercial engine converts signal into market advantage, co-project delivery, and reciprocal equity upside.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[10px] text-white/40 flex items-center justify-between">
            <span>CAPITAL_LOOP</span>
            <span className="text-amber-400">COMPOUNDING</span>
          </div>
        </div>
      </div>

      {/* Live Transaction Ledger Footer */}
      <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-white/60">
          <Terminal className="w-3.5 h-3.5 text-teal-400" />
          <span>CURRENT_PROTOCOL: <strong className="text-white">{activeFlow.metric}</strong></span>
        </div>
        <div className="text-white/40 text-[11px]">
          CONSENSUS: <span className="text-teal-400 font-bold">UNANIMOUS_RECIPROCITY</span> // SYSTEM_LOAD: <span className="text-white">OPTIMAL</span>
        </div>
      </div>
    </div>
  );
}
