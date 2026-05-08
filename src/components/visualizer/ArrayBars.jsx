import { motion } from 'framer-motion'

export default function ArrayBars({ array, comparingIndices = [], swappingIndices = [], sortedIndices = new Set(), searchingIndex, foundIndex }) {
  const maxVal = Math.max(...array, 1)

  const getBarClass = (index) => {
    if (foundIndex === index) return 'bar-found'
    if (sortedIndices.has?.(index) || (sortedIndices instanceof Set && sortedIndices.has(index))) return 'bar-sorted'
    if (swappingIndices.includes(index)) return 'bar-swapping'
    if (comparingIndices.includes(index)) return 'bar-comparing'
    if (searchingIndex === index) return 'bar-searching'
    return 'bar-default'
  }

  return (
    <div className="w-full h-full flex items-end justify-center gap-[2px] px-2">
      {array.map((value, index) => {
        const heightPercent = (value / maxVal) * 100
        return (
          <motion.div
            key={index}
            layout
            transition={{ duration: 0.15 }}
            className={`flex-1 max-w-3 min-w-[3px] ${getBarClass(index)}`}
            style={{ height: `${heightPercent}%` }}
          />
        )
      })}
    </div>
  )
}
