import { useTheme } from '../../context/ThemeContext'
import { ALGORITHMS } from '../../constants/algorithmData'
import { Clock, HardDrive, Code2, Sparkles } from 'lucide-react'

export default function InfoPanel({ algorithmId }) {
  const { isDark } = useTheme()
  const algo = ALGORITHMS[algorithmId]
  if (!algo) return null

  return (
    <div className={`card p-8 space-y-8 ${isDark ? 'bg-surface-900 border-white/[0.06]' : ''}`}>
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-2xl font-bold tracking-tight">{algo.name}</h3>
        </div>
        <p className={`text-base leading-relaxed font-medium ${isDark ? 'text-surface-400' : 'text-surface-600'}`}>
          {algo.description}
        </p>
      </div>

      {/* Complexity cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ComplexityCard icon={<Clock className="w-4 h-4" />} label="Best Case" value={algo.timeComplexity.best} color="accent" isDark={isDark} />
        <ComplexityCard icon={<Clock className="w-4 h-4" />} label="Average Case" value={algo.timeComplexity.average} color="primary" isDark={isDark} />
        <ComplexityCard icon={<Clock className="w-4 h-4" />} label="Worst Case" value={algo.timeComplexity.worst} color="rose" isDark={isDark} />
        <ComplexityCard icon={<HardDrive className="w-4 h-4" />} label="Space" value={algo.spaceComplexity} color="cyan" isDark={isDark} />
      </div>

      {/* Pseudocode */}
      {algo.pseudocode && (
        <div className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-surface-950 border-white/[0.06]' : 'bg-surface-50 border-surface-200'}`}>
          <div className={`flex items-center gap-2 px-5 py-3.5 border-b ${isDark ? 'border-white/[0.06] bg-surface-900/50' : 'border-surface-200 bg-white'}`}>
            <Code2 className={`w-4.5 h-4.5 ${isDark ? 'text-surface-500' : 'text-surface-400'}`} />
            <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>Implementation Logic</span>
          </div>
          <div className="p-6 overflow-x-auto">
            <pre className={`font-mono text-sm leading-loose ${isDark ? 'text-surface-300' : 'text-surface-700'}`}>
              <code>{algo.pseudocode}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}

function ComplexityCard({ icon, label, value, color, isDark }) {
  const colorMap = {
    primary: isDark ? 'text-primary-400 bg-primary-500/10 border-primary-500/20' : 'text-primary-600 bg-primary-50 border-primary-100',
    accent: isDark ? 'text-accent-400 bg-accent-500/10 border-accent-500/20' : 'text-accent-600 bg-accent-50 border-accent-100',
    rose: isDark ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' : 'text-rose-600 bg-rose-50 border-rose-100',
    cyan: isDark ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' : 'text-cyan-600 bg-cyan-50 border-cyan-100',
  }
  const c = colorMap[color]

  return (
    <div className={`rounded-xl p-4 border transition-transform duration-200 hover:-translate-y-1 ${isDark ? 'bg-surface-850 border-white/[0.06]' : 'bg-white shadow-sm border-surface-200'}`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`p-1.5 rounded-lg border ${c}`}>{icon}</div>
        <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-surface-500' : 'text-surface-500'}`}>{label}</span>
      </div>
      <span className={`text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-surface-900'}`}>{value}</span>
    </div>
  )
}
