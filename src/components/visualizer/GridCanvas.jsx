import { useTheme } from '../../context/ThemeContext'

export default function GridCanvas({ grid, onToggleWall, isRunning }) {
  const { isDark } = useTheme()

  const getNodeClass = (node) => {
    if (node.isStart) return 'grid-node-start'
    if (node.isEnd) return 'grid-node-end'
    if (node.isPath) return 'grid-node-path'
    if (node.isVisited) return 'grid-node-visited'
    if (node.isWall) return 'grid-node-wall'
    return ''
  }

  return (
    <div className="flex flex-col items-center gap-0">
      {grid.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-0">
          {row.map((node, colIdx) => (
            <div
              key={`${rowIdx}-${colIdx}`}
              className={`grid-node ${getNodeClass(node)}`}
              onMouseDown={() => !isRunning && onToggleWall(rowIdx, colIdx)}
              onMouseEnter={(e) => {
                if (e.buttons === 1 && !isRunning) onToggleWall(rowIdx, colIdx)
              }}
            />
          ))}
        </div>
      ))}

      {/* Legend */}
      <div className={`flex flex-wrap items-center gap-5 mt-6 text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        <LegendItem color="bg-accent-500" label="Start" />
        <LegendItem color="bg-rose-500" label="End" />
        <LegendItem color={isDark ? 'bg-slate-300' : 'bg-slate-800'} label="Wall" />
        <LegendItem color="bg-primary-300" label="Visited" />
        <LegendItem color="bg-amber-400" label="Shortest Path" />
      </div>
    </div>
  )
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-3.5 h-3.5 rounded ${color}`} />
      <span>{label}</span>
    </div>
  )
}
