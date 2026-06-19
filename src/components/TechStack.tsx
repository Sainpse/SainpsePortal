import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Code2, 
  Database, 
  Cloud, 
  Server, 
  Cpu, 
  Network, 
  Zap, 
  FileCode, 
  Palette, 
  Layers, 
  LineChart, 
  MessageSquare, 
  FileJson, 
  HardDrive, 
  Search, 
  Container, 
  GitBranch,
  BrainCircuit,
  Video
} from 'lucide-react';

const techStack = {
  'Frontend': [
    { name: 'React', logo: '/tech/react.svg', description: 'Component-based architecture for high-performance interfaces.', icon: Code2 },
    { name: 'TypeScript', logo: '/tech/typescript.svg', description: 'Static type definitions for mission-critical reliability.', icon: FileCode },
    { name: 'Tailwind CSS', logo: '/tech/tailwind.svg', description: 'Rapid utility-first styling for agile deployments.', icon: Palette },
    { name: 'Next.js', logo: '/tech/nextjs.svg', description: 'Server-side rendering for optimal performance.', icon: Layers },
    { name: 'Remotion', logo: '/tech/remotion.svg', description: 'Programmatic video generation for dynamic assets.', icon: Video }
  ],
  'Intelligence': [
    { name: 'TensorFlow', logo: '/tech/tensorflow.svg', description: 'Industrial-grade machine learning frameworks.', icon: BrainCircuit },
    { name: 'PyTorch', logo: '/tech/pytorch.svg', description: 'Deep learning flexibility for advanced research.', icon: Cpu },
    { name: 'Scikit-learn', logo: '/tech/scikit.svg', description: 'Data mining and predictive analysis engines.', icon: LineChart },
    { name: 'Hugging Face', logo: '/tech/huggingface.svg', description: 'State-of-the-art natural language processing.', icon: MessageSquare }
  ],
  'Infrastructure': [
    { name: 'Docker', logo: '/tech/docker.svg', description: 'Isolated containerization for consistent environments.', icon: Container },
    { name: 'Kubernetes', logo: '/tech/kubernetes.svg', description: 'Automated scaling and container orchestration.', icon: Network },
    { name: 'PostgreSQL', logo: '/tech/postgresql.svg', description: 'Relational integrity for secure data architectures.', icon: Database },
    { name: 'Redis', logo: '/tech/redis.svg', description: 'In-memory caching for ultra-low latency response.', icon: HardDrive }
  ],
};

const categoryIcons: Record<string, React.ReactNode> = {
  'Frontend': <Code2 className="w-5 h-5" />,
  'Intelligence': <Cpu className="w-5 h-5" />,
  'Infrastructure': <Cloud className="w-5 h-5" />,
};

const TechStack = () => {
  const [selectedCategory, setSelectedCategory] = useState(Object.keys(techStack)[0]);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section className="section-reveal py-24 px-4 relative overflow-hidden bg-[#070808]">
      <div className="absolute inset-0 sainpse-grid opacity-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span className="text-xs font-black uppercase tracking-widest text-accent">Combat Readiness</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black text-snow tracking-tighter uppercase mb-6">
              The Intelligence <span className="text-accent">Arsenal</span>
            </h2>
            <p className="text-lg text-snow/60 border-l border-white/10 pl-6 max-w-xl italic">
              "We don't just use software; we deploy weaponized infrastructure designed for the edge of the possible."
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {Object.keys(techStack).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex items-center gap-2 px-6 py-3 border transition-all duration-300 font-black uppercase text-xs tracking-widest ${
                  selectedCategory === category
                    ? 'bg-accent border-accent text-[#03110f]'
                    : 'bg-white/5 border-white/10 text-snow/70 hover:border-accent/40'
                }`}
              >
                {categoryIcons[category]}
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          <AnimatePresence mode="wait">
            {techStack[selectedCategory as keyof typeof techStack].map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group relative p-8 bg-[#0d1110] border border-white/5 hover:border-accent/30 transition-all duration-300"
                onHoverStart={() => setHoveredTech(tech.name)}
                onHoverEnd={() => setHoveredTech(null)}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="w-12 h-12 bg-white/5 p-2 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all">
                      <img src={tech.logo} alt={tech.name} className="w-full h-full object-contain" />
                    </div>
                    <tech.icon className="w-5 h-5 text-snow/20 group-hover:text-accent transition-colors" />
                  </div>
                  
                  <h3 className="text-xl font-black text-snow mb-3 uppercase tracking-tight group-hover:text-accent transition-colors">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-snow/50 leading-relaxed">
                    {tech.description}
                  </p>
                  
                  {hoveredTech === tech.name && (
                    <motion.div 
                      layoutId="glitch-line"
                      className="absolute bottom-0 left-0 h-1 bg-accent w-full"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-white/10 bg-white/[0.02]">
          {['Slack', 'Discord', 'GitHub', 'Linear', 'AWS', 'Vercel'].map((p) => (
            <div key={p} className="p-6 border-r border-white/5 last:border-r-0 flex flex-col items-center justify-center hover:bg-white/5 transition-colors group">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-snow/30 group-hover:text-accent transition-colors">
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;