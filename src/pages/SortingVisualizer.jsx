import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import ControlPanel from '../components/visualizer/ControlPanel'
import ArrayBars from '../components/visualizer/ArrayBars'
import InfoPanel from '../components/visualizer/InfoPanel'
import { useSortingVisualizer } from '../hooks/useSortingVisualizer'
import { BarChart3 } from 'lucide-react'

export default function SortingVisualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubbleSort')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const sorting = useSortingVisualizer(selectedAlgorithm)

  return (
    <div className="flex min-h-screen">
      <Sidebar
        selectedAlgorithm={selectedAlgorithm}
        onSelectAlgorithm={setSelectedAlgorithm}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        category="sorting"
      />

      <main className="flex-1 lg:ml-72 pt-[120px] px-4 md:px-8 pb-10 overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-500/10 mb-4">
              <BarChart3 className="w-6 h-6 text-primary-500" />
            </div>
            <h1 className="text-5xl font-bold leading-tight mb-4">Sorting Visualizer</h1>
            <p className="text-secondary max-w-lg mx-auto">
              Watch how sorting algorithms rearrange data step by step
            </p>
          </div>

          {/* Controls */}
          <ControlPanel
            isRunning={sorting.isRunning}
            isPaused={sorting.isPaused}
            onStart={sorting.start}
            onPause={sorting.pause}
            onReset={sorting.reset}
            onGenerateNew={sorting.generateNew}
            speed={sorting.speed}
            onSpeedChange={sorting.setSpeed}
            arraySize={sorting.arraySize}
            onArraySizeChange={sorting.setArraySize}
            category="sorting"
          />

          {/* Visualization Area */}
          <div className="card max-w-5xl mx-auto w-full h-[400px] p-8 flex items-end justify-center shadow-xl">
            <ArrayBars
              array={sorting.array}
              comparingIndices={sorting.comparingIndices}
              swappingIndices={sorting.swappingIndices}
              sortedIndices={sorting.sortedIndices}
            />
          </div>

          {/* Info */}
          <div className="max-w-5xl mx-auto w-full">
            <InfoPanel algorithmId={selectedAlgorithm} />
          </div>
        </div>
      </main>
    </div>
  )
}
