import { Play, Pause, RotateCcw, RefreshCw } from 'lucide-react'

export default function ControlPanel({
  isRunning, isPaused, onStart, onPause, onReset, onGenerateNew,
  speed, onSpeedChange, arraySize, onArraySizeChange,
  category, searchTarget, onSearchTargetChange
}) {
  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto">
      {/* Primary Actions Group */}
      <div className="card p-2 flex flex-wrap items-center justify-center gap-2 max-w-fit mx-auto">
        {!isRunning || isPaused ? (
          <button onClick={onStart} className="btn-primary h-[40px] px-6 text-sm">
            <Play className="w-4 h-4 mr-2" /> {isPaused ? 'Resume' : 'Start'}
          </button>
        ) : (
          <button onClick={onPause} className="btn-primary h-[40px] px-6 text-sm bg-amber-500 hover:bg-amber-600">
            <Pause className="w-4 h-4 mr-2" /> Pause
          </button>
        )}

        <button onClick={onReset} className="btn-secondary h-[40px] px-4 text-sm border-none hover:bg-white/5">
          <RotateCcw className="w-4 h-4 mr-2" /> Reset
        </button>

        {(category === 'sorting' || category === 'searching') && (
          <button
            onClick={onGenerateNew}
            disabled={isRunning}
            className="btn-secondary h-[40px] px-4 text-sm border-none hover:bg-white/5 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRunning ? 'animate-spin' : ''}`} /> New Data
          </button>
        )}
      </div>

      {/* Settings Group */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Speed Slider */}
        <div className="card px-4 py-3 flex flex-col gap-2 min-w-[180px]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-secondary font-medium uppercase">Speed</span>
            <span className="text-xs text-primary-500 font-bold">{Math.round(100 - speed / 10)}%</span>
          </div>
          <input
            type="range"
            min={10} max={1000} step={10}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Size Slider */}
        {(category === 'sorting' || category === 'searching') && (
          <div className="card px-4 py-3 flex flex-col gap-2 min-w-[180px]">
            <div className="flex items-center justify-between">
              <span className="text-xs text-secondary font-medium uppercase">Size</span>
              <span className="text-xs text-primary-500 font-bold">{arraySize}</span>
            </div>
            <input
              type="range"
              min={10} max={100} step={1}
              value={arraySize}
              onChange={(e) => onArraySizeChange(Number(e.target.value))}
              disabled={isRunning}
              className="w-full disabled:opacity-50"
            />
          </div>
        )}

        {/* Search Target Input */}
        {category === 'searching' && (
          <div className="card px-4 py-2 flex flex-col justify-center min-w-[180px]">
            <span className="text-xs text-secondary font-medium uppercase mb-1">Target</span>
            <input
              type="number"
              value={searchTarget || ''}
              onChange={(e) => onSearchTargetChange(Number(e.target.value))}
              className="w-full bg-transparent text-white text-sm border-b border-white/20 focus:border-primary-500 outline-none pb-1"
              placeholder="Enter number..."
            />
          </div>
        )}
      </div>
    </div>
  )
}
