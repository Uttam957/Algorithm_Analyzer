import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALGORITHMS, ALGORITHM_CATEGORIES } from '../constants/algorithmData'
import { BookOpen, ChevronDown, Clock, HardDrive, Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Learn() {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <div className="pt-[120px] pb-10 min-h-screen">
      <div className="container-main py-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500/10 text-primary-500 text-sm font-semibold mb-6">
            <BookOpen className="w-4 h-4" />
            Algorithm Reference
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">Learn Algorithms</h1>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            Explore each algorithm's logic, pseudocode, and complexity analysis.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-20 max-w-4xl mx-auto">
          {ALGORITHM_CATEGORIES.map((cat) => (
            <section key={cat.id}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl">{cat.name} Algorithms</h2>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div className="flex flex-col gap-4">
                {Object.values(ALGORITHMS)
                  .filter(a => a.category === cat.id)
                  .map((algo) => (
                    <AlgoCard
                      key={algo.id}
                      algo={algo}
                      isOpen={expandedId === algo.id}
                      onToggle={() => setExpandedId(expandedId === algo.id ? null : algo.id)}
                    />
                  ))}
              </div>
            </section>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 max-w-4xl mx-auto text-center card p-16 shadow-xl">
          <h2 className="mb-6">Ready to visualize?</h2>
          <p className="text-secondary text-lg mb-8">
            Put your knowledge into practice with interactive visualizations.
          </p>
          <Link to="/sorting" className="btn-primary h-[56px] px-8 text-lg">
            Launch Visualizer
          </Link>
        </div>
      </div>
    </div>
  )
}

function AlgoCard({ algo, isOpen, onToggle }) {
  const linkTo = algo.category === 'sorting' ? '/sorting' : algo.category === 'searching' ? '/searching' : '/pathfinding'

  return (
    <div className={`card overflow-hidden transition-all duration-300 ${isOpen ? 'border-primary-500/50' : ''}`}>
      {/* Header — always visible */}
      <button onClick={onToggle} className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors">
        <div className="flex-1 pr-6">
          <h3 className="text-2xl mb-2">{algo.name}</h3>
          <p className="text-secondary truncate">{algo.description}</p>
        </div>

        <div className="flex items-center gap-6 flex-shrink-0">
          {/* Mini complexity badges */}
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#1e293b] text-secondary">
              <span className="opacity-50 mr-2 font-sans">AVG</span>{algo.timeComplexity.average}
            </span>
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#1e293b] text-secondary">
              <span className="opacity-50 mr-2 font-sans">SPC</span>{algo.spaceComplexity}
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center transition-colors">
            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-500' : 'text-secondary'}`} />
          </div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-white/10 space-y-8">
              <p className="text-secondary pt-4 leading-relaxed">
                {algo.description}
              </p>

              {/* Complexity grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MiniStat label="Best Case" value={algo.timeComplexity.best} icon={<Clock className="w-4 h-4" />} />
                <MiniStat label="Average Case" value={algo.timeComplexity.average} icon={<Clock className="w-4 h-4" />} />
                <MiniStat label="Worst Case" value={algo.timeComplexity.worst} icon={<Clock className="w-4 h-4" />} />
                <MiniStat label="Space" value={algo.spaceComplexity} icon={<HardDrive className="w-4 h-4" />} />
              </div>

              {/* Pseudocode */}
              {algo.pseudocode && (
                <div className="rounded-xl border border-white/10 bg-[#020617] overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                    <Code2 className="w-4 h-4 text-secondary" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">Pseudocode</span>
                  </div>
                  <div className="p-5 overflow-x-auto">
                    <pre className="font-mono text-sm leading-loose text-secondary">
                      <code>{algo.pseudocode}</code>
                    </pre>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <Link to={linkTo} className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-medium transition-colors">
                  Visualize {algo.name} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MiniStat({ label, value, icon }) {
  return (
    <div className="rounded-xl p-4 border border-white/10 bg-[#1e293b]/50">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-secondary">{icon}</span>
        <span className="text-xs font-medium uppercase tracking-wider text-secondary">{label}</span>
      </div>
      <span className="text-lg font-bold">{value}</span>
    </div>
  )
}
