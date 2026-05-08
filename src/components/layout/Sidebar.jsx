import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'
import { ALGORITHM_CATEGORIES, getAlgorithmsByCategory } from '../../constants/algorithmData'
import { ArrowUpDown, Search, Route, PanelLeft, ChevronRight } from 'lucide-react'

const iconMap = { ArrowUpDown, Search, Route }

export default function Sidebar({ selectedAlgorithm, onSelectAlgorithm, isOpen, onClose, category: activeCategory }) {
  const { isDark } = useTheme()
  const [collapsed, setCollapsed] = useState(false)

  const categories = activeCategory
    ? ALGORITHM_CATEGORIES.filter(c => c.id === activeCategory)
    : ALGORITHM_CATEGORIES

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-surface-950/50 backdrop-blur-sm z-30 lg:hidden" 
            onClick={onClose} 
          />
        )}
      </AnimatePresence>

      <aside
        className="fixed top-[80px] left-0 w-72 h-[calc(100vh-80px)] bg-[#0f172a] border-r border-white/10 overflow-y-auto z-40"
      >
        <div className="p-4 flex flex-col h-full">
          {/* Collapse toggle */}
          <div className="flex items-center justify-between mb-6 px-2">
            {!collapsed && (
              <span className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
                {activeCategory || 'Algorithms'}
              </span>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className={`p-2 rounded-xl hidden lg:flex items-center justify-center transition-colors ${
                isDark 
                  ? 'hover:bg-white/[0.06] text-surface-400 hover:text-white' 
                  : 'hover:bg-surface-100 text-surface-500 hover:text-surface-900'
              } ${collapsed ? 'mx-auto' : ''}`}
            >
              <PanelLeft className={`w-4.5 h-4.5 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Algorithm list */}
          <div className="space-y-8 flex-1">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon]
              const algos = getAlgorithmsByCategory(cat.id)

              return (
                <div key={cat.id}>
                  {!collapsed && (
                    <div className="flex items-center gap-2.5 px-2 mb-3">
                      {Icon && <Icon className={`w-4 h-4 ${isDark ? 'text-surface-500' : 'text-surface-400'}`} />}
                      <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
                        {cat.name}
                      </span>
                    </div>
                  )}

                  <div className="space-y-1">
                    {algos.map((algo) => {
                      const selected = selectedAlgorithm === algo.id
                      return (
                        <button
                          key={algo.id}
                          onClick={() => { onSelectAlgorithm(algo.id); onClose?.() }}
                          className={`w-full group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                            selected
                              ? isDark 
                                ? 'bg-primary-500/10 text-primary-400' 
                                : 'bg-primary-50 text-primary-700'
                              : isDark 
                                ? 'text-surface-400 hover:bg-white/[0.04] hover:text-surface-200' 
                                : 'text-surface-600 hover:bg-surface-50 hover:text-surface-900'
                          }`}
                          title={algo.name}
                        >
                          {/* Active Indicator */}
                          {selected && (
                            <motion.div 
                              layoutId={`active-indicator-${cat.id}`}
                              className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-primary-500" 
                            />
                          )}
                          
                          {collapsed ? (
                            <div className={`mx-auto p-2 rounded-lg ${selected ? (isDark ? 'bg-primary-500/20' : 'bg-primary-100') : 'group-hover:bg-surface-100 dark:group-hover:bg-surface-800'}`}>
                              {Icon && <Icon className="w-4.5 h-4.5" />}
                            </div>
                          ) : (
                            <>
                              <span className="truncate flex-1 text-left">{algo.name}</span>
                              <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${selected ? 'opacity-100' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                            </>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </aside>
    </>
  )
}
