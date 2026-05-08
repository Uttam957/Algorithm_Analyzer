import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import ControlPanel from '../components/visualizer/ControlPanel'
import GridCanvas from '../components/visualizer/GridCanvas'
import InfoPanel from '../components/visualizer/InfoPanel'
import { usePathfindingVisualizer } from '../hooks/usePathfindingVisualizer'
import { Route as RouteIcon } from 'lucide-react'

export default function PathfindingVisualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathfinding = usePathfindingVisualizer(selectedAlgorithm)

  return (
    <div className="flex min-h-screen">
      <Sidebar
        selectedAlgorithm={selectedAlgorithm}
        onSelectAlgorithm={setSelectedAlgorithm}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        category="pathfinding"
      />

      <main className="flex-1 lg:ml-72 pt-[120px] px-4 md:px-8 pb-10 overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#10b981]/10 mb-4">
              <RouteIcon className="w-6 h-6 text-[#10b981]" />
            </div>
            <h1 className="text-5xl font-bold leading-tight mb-4">Pathfinding Visualizer</h1>
            <p className="text-secondary max-w-lg mx-auto">
              Click the grid to place walls, then start the algorithm
            </p>
          </div>

          {/* Controls */}
          <ControlPanel
            isRunning={pathfinding.isRunning}
            isPaused={false}
            onStart={pathfinding.start}
            onPause={() => {}}
            onReset={pathfinding.reset}
            onGenerateNew={() => {}}
            speed={pathfinding.speed}
            onSpeedChange={pathfinding.setSpeed}
            category="pathfinding"
          />

          {/* Grid Area */}
          <div className="card max-w-6xl mx-auto w-full min-h-[500px] p-8 flex items-center justify-center overflow-auto shadow-xl">
            <GridCanvas
              grid={pathfinding.grid}
              onToggleWall={pathfinding.toggleWall}
              isRunning={pathfinding.isRunning}
            />
          </div>

          {/* Info */}
          <div className="max-w-6xl mx-auto w-full">
            <InfoPanel algorithmId={selectedAlgorithm} />
          </div>
        </div>
      </main>
    </div>
  )
}
