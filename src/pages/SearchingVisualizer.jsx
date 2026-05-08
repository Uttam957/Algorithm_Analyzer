import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import ControlPanel from '../components/visualizer/ControlPanel'
import ArrayBars from '../components/visualizer/ArrayBars'
import InfoPanel from '../components/visualizer/InfoPanel'
import { useSearchingVisualizer } from '../hooks/useSearchingVisualizer'
import { Search } from 'lucide-react'

export default function SearchingVisualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('linearSearch')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const searching = useSearchingVisualizer(selectedAlgorithm)

  return (
    <div className="flex min-h-screen">
      <Sidebar
        selectedAlgorithm={selectedAlgorithm}
        onSelectAlgorithm={setSelectedAlgorithm}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        category="searching"
      />

      <main className="flex-1 lg:ml-72 pt-[120px] px-4 md:px-8 pb-10 overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-secondary-500/10 mb-4">
              <Search className="w-6 h-6 text-secondary-500" />
            </div>
            <h1 className="text-5xl font-bold leading-tight mb-4">Searching Visualizer</h1>
            <p className="text-secondary max-w-lg mx-auto">
              Visualize how search algorithms locate target values
            </p>
          </div>

          {/* Controls */}
          <ControlPanel
            isRunning={searching.isRunning}
            isPaused={searching.isPaused}
            onStart={searching.start}
            onPause={searching.pause}
            onReset={searching.reset}
            onGenerateNew={searching.generateNew}
            speed={searching.speed}
            onSpeedChange={searching.setSpeed}
            arraySize={searching.arraySize}
            onArraySizeChange={searching.setArraySize}
            category="searching"
            searchTarget={searching.target}
            onSearchTargetChange={searching.setTarget}
          />

          {/* Visualization Area */}
          <div className="card max-w-5xl mx-auto w-full h-[400px] p-8 flex items-end justify-center shadow-xl">
            <ArrayBars
              array={searching.array}
              searchingIndex={searching.searchingIndex}
              foundIndex={searching.foundIndex}
              comparingIndices={searching.comparingIndices}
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
