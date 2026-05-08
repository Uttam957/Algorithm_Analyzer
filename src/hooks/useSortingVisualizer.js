import { useState, useRef, useCallback, useEffect } from 'react'
import { generateRandomArray } from '../utils/helpers'
import { bubbleSortSteps } from '../utils/sorting/bubbleSort'
import { selectionSortSteps } from '../utils/sorting/selectionSort'
import { insertionSortSteps } from '../utils/sorting/insertionSort'
import { mergeSortSteps } from '../utils/sorting/mergeSort'
import { quickSortSteps } from '../utils/sorting/quickSort'

const algorithmMap = {
  bubbleSort: bubbleSortSteps,
  selectionSort: selectionSortSteps,
  insertionSort: insertionSortSteps,
  mergeSort: mergeSortSteps,
  quickSort: quickSortSteps,
}

/**
 * Custom hook to manage sorting visualizer state and animation loop.
 */
export function useSortingVisualizer(algorithmId, initialSize = 30) {
  const [array, setArray] = useState(() => generateRandomArray(initialSize))
  const [arraySize, setArraySize] = useState(initialSize)
  const [speed, setSpeed] = useState(50)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [comparingIndices, setComparingIndices] = useState([])
  const [swappingIndices, setSwappingIndices] = useState([])
  const [sortedIndices, setSortedIndices] = useState(new Set())

  const stepsRef = useRef([])
  const stepIndexRef = useRef(0)
  const timeoutRef = useRef(null)
  const isPausedRef = useRef(false)
  const isRunningRef = useRef(false)

  // Generate new array when size changes
  const generateNew = useCallback(() => {
    if (isRunning) return
    const newArr = generateRandomArray(arraySize)
    setArray(newArr)
    setComparingIndices([])
    setSwappingIndices([])
    setSortedIndices(new Set())
    stepsRef.current = []
    stepIndexRef.current = 0
  }, [arraySize, isRunning])

  // Recalculate delay from speed (1 = slowest, 100 = fastest)
  const getDelay = useCallback(() => {
    return Math.max(5, 500 - (speed / 100) * 495)
  }, [speed])

  // Animation step runner
  const runStep = useCallback(() => {
    if (!isRunningRef.current || isPausedRef.current) return

    const steps = stepsRef.current
    const idx = stepIndexRef.current

    if (idx >= steps.length) {
      // All steps done — mark all as sorted
      setComparingIndices([])
      setSwappingIndices([])
      setSortedIndices(new Set(Array.from({ length: steps[steps.length - 1]?.array.length || 0 }, (_, i) => i)))
      setIsRunning(false)
      isRunningRef.current = false
      return
    }

    const step = steps[idx]

    switch (step.type) {
      case 'compare':
        setComparingIndices(step.indices)
        setSwappingIndices([])
        break
      case 'swap':
      case 'overwrite':
        setSwappingIndices(step.indices)
        setComparingIndices([])
        setArray([...step.array])
        break
      case 'sorted':
        setSortedIndices(prev => {
          const next = new Set(prev)
          step.indices.forEach(i => next.add(i))
          return next
        })
        setComparingIndices([])
        setSwappingIndices([])
        break
      case 'pivot':
        setComparingIndices(step.indices)
        break
      default:
        break
    }

    stepIndexRef.current = idx + 1
    timeoutRef.current = setTimeout(runStep, getDelay())
  }, [getDelay])

  // Start sorting
  const start = useCallback(() => {
    if (isPaused) {
      // Resume
      setIsPaused(false)
      isPausedRef.current = false
      isRunningRef.current = true
      runStep()
      return
    }

    const getSteps = algorithmMap[algorithmId]
    if (!getSteps) return

    const steps = getSteps(array)
    stepsRef.current = steps
    stepIndexRef.current = 0
    setSortedIndices(new Set())
    setIsRunning(true)
    setIsPaused(false)
    isRunningRef.current = true
    isPausedRef.current = false

    setTimeout(runStep, 50)
  }, [algorithmId, array, isPaused, runStep])

  // Pause
  const pause = useCallback(() => {
    setIsPaused(true)
    isPausedRef.current = true
    clearTimeout(timeoutRef.current)
  }, [])

  // Reset
  const reset = useCallback(() => {
    clearTimeout(timeoutRef.current)
    setIsRunning(false)
    setIsPaused(false)
    isRunningRef.current = false
    isPausedRef.current = false
    setComparingIndices([])
    setSwappingIndices([])
    setSortedIndices(new Set())
    stepsRef.current = []
    stepIndexRef.current = 0
    setArray(generateRandomArray(arraySize))
  }, [arraySize])

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  // Reset when algorithm changes
  useEffect(() => {
    reset()
  }, [algorithmId])

  return {
    array,
    arraySize,
    setArraySize: (size) => {
      setArraySize(size)
      if (!isRunning) {
        setArray(generateRandomArray(size))
        setSortedIndices(new Set())
        setComparingIndices([])
        setSwappingIndices([])
      }
    },
    speed,
    setSpeed,
    isRunning,
    isPaused,
    comparingIndices,
    swappingIndices,
    sortedIndices,
    start,
    pause,
    reset,
    generateNew,
  }
}
