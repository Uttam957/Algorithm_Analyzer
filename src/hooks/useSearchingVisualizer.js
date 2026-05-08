import { useState, useRef, useCallback, useEffect } from 'react'
import { generateSortedArray, generateRandomArray } from '../utils/helpers'
import { linearSearchSteps } from '../utils/searching/linearSearch'
import { binarySearchSteps } from '../utils/searching/binarySearch'

const algorithmMap = {
  linearSearch: linearSearchSteps,
  binarySearch: binarySearchSteps,
}

/**
 * Custom hook to manage searching visualizer state.
 */
export function useSearchingVisualizer(algorithmId, initialSize = 30) {
  const isBinary = algorithmId === 'binarySearch'
  
  const [array, setArray] = useState(() => 
    isBinary ? generateSortedArray(initialSize) : generateRandomArray(initialSize)
  )
  const [arraySize, setArraySize] = useState(initialSize)
  const [speed, setSpeed] = useState(50)
  const [target, setTarget] = useState(null)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [searchingIndex, setSearchingIndex] = useState(null)
  const [foundIndex, setFoundIndex] = useState(null)
  const [comparingIndices, setComparingIndices] = useState([]) // For Binary Search range [low, high]

  const stepsRef = useRef([])
  const stepIndexRef = useRef(0)
  const timeoutRef = useRef(null)
  const isPausedRef = useRef(false)
  const isRunningRef = useRef(false)

  // Generate new array
  const generateNew = useCallback(() => {
    if (isRunning) return
    const newArr = isBinary ? generateSortedArray(arraySize) : generateRandomArray(arraySize)
    setArray(newArr)
    setSearchingIndex(null)
    setFoundIndex(null)
    setComparingIndices([])
    setTarget(newArr[Math.floor(Math.random() * newArr.length)])
    stepsRef.current = []
    stepIndexRef.current = 0
  }, [arraySize, isRunning, isBinary])

  useEffect(() => {
    if (target === null && array.length > 0) {
      setTarget(array[Math.floor(Math.random() * array.length)])
    }
  }, [array, target])

  const getDelay = useCallback(() => {
    return Math.max(10, 500 - (speed / 100) * 490)
  }, [speed])

  const runStep = useCallback(() => {
    if (!isRunningRef.current || isPausedRef.current) return

    const steps = stepsRef.current
    const idx = stepIndexRef.current

    if (idx >= steps.length) {
      setIsRunning(false)
      isRunningRef.current = false
      return
    }

    const step = steps[idx]

    switch (step.type) {
      case 'searching':
        setSearchingIndex(step.indices[0])
        setComparingIndices([])
        break
      case 'range':
        setComparingIndices(step.indices) // [low, high]
        setSearchingIndex(null)
        break
      case 'found':
        setFoundIndex(step.indices[0])
        setSearchingIndex(null)
        setComparingIndices([])
        break
      case 'not-found':
        setSearchingIndex(null)
        setComparingIndices([])
        break
    }

    stepIndexRef.current = idx + 1
    timeoutRef.current = setTimeout(runStep, getDelay())
  }, [getDelay])

  const start = useCallback(() => {
    if (isPaused) {
      setIsPaused(false)
      isPausedRef.current = false
      isRunningRef.current = true
      runStep()
      return
    }

    if (target === null) return

    const getSteps = algorithmMap[algorithmId]
    if (!getSteps) return

    const steps = getSteps(array, target)
    stepsRef.current = steps
    stepIndexRef.current = 0
    setSearchingIndex(null)
    setFoundIndex(null)
    setComparingIndices([])
    setIsRunning(true)
    setIsPaused(false)
    isRunningRef.current = true
    isPausedRef.current = false

    runStep()
  }, [algorithmId, array, target, isPaused, runStep])

  const pause = useCallback(() => {
    setIsPaused(true)
    isPausedRef.current = true
    clearTimeout(timeoutRef.current)
  }, [])

  const reset = useCallback(() => {
    clearTimeout(timeoutRef.current)
    setIsRunning(false)
    setIsPaused(false)
    isRunningRef.current = false
    isPausedRef.current = false
    setSearchingIndex(null)
    setFoundIndex(null)
    setComparingIndices([])
    stepIndexRef.current = 0
  }, [])

  useEffect(() => {
    reset()
    const newArr = isBinary ? generateSortedArray(arraySize) : generateRandomArray(arraySize)
    setArray(newArr)
    setTarget(newArr[Math.floor(Math.random() * newArr.length)])
  }, [algorithmId, arraySize, isBinary, reset])

  return {
    array,
    arraySize,
    setArraySize,
    speed,
    setSpeed,
    target,
    setTarget,
    isRunning,
    isPaused,
    searchingIndex,
    foundIndex,
    comparingIndices,
    start,
    pause,
    reset,
    generateNew
  }
}
