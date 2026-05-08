import { useState, useCallback, useRef, useEffect } from 'react'
import { createGrid } from '../utils/helpers'
import { bfs } from '../utils/pathfinding/bfs'
import { dfs } from '../utils/pathfinding/dfs'
import { dijkstra } from '../utils/pathfinding/dijkstra'
import { astar } from '../utils/pathfinding/astar'

const algorithmMap = {
  bfs: bfs,
  dfs: dfs,
  dijkstra: dijkstra,
  astar: astar,
}

/**
 * Custom hook to manage pathfinding visualizer state.
 */
export function usePathfindingVisualizer(algorithmId) {
  const ROWS = 20
  const COLS = Math.floor(window.innerWidth / 35)
  const START_NODE = { row: 10, col: 5 }
  const END_NODE = { row: 10, col: COLS - 6 }

  const [grid, setGrid] = useState(() => createGrid(ROWS, COLS, START_NODE, END_NODE))
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(80)

  const timeoutRefs = useRef([])

  const clearTimeouts = useCallback(() => {
    timeoutRefs.current.forEach(clearTimeout)
    timeoutRefs.current = []
  }, [])

  const toggleWall = useCallback((row, col) => {
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(r => r.map(node => ({ ...node })))
      const node = newGrid[row][col]
      if (!node.isStart && !node.isEnd) {
        node.isWall = !node.isWall
      }
      return newGrid
    })
  }, [])

  const animate = useCallback((visitedOrder, path) => {
    clearTimeouts()
    setIsRunning(true)

    const delay = Math.max(5, 100 - speed)

    for (let i = 0; i <= visitedOrder.length; i++) {
      if (i === visitedOrder.length) {
        const t = setTimeout(() => {
          animatePath(path)
        }, delay * i)
        timeoutRefs.current.push(t)
        return
      }

      const t = setTimeout(() => {
        const node = visitedOrder[i]
        setGrid(prev => {
          const newGrid = [...prev]
          newGrid[node.row] = [...newGrid[node.row]]
          newGrid[node.row][node.col] = { ...newGrid[node.row][node.col], isVisited: true }
          return newGrid
        })
      }, delay * i)
      timeoutRefs.current.push(t)
    }
  }, [speed, clearTimeouts])

  const animatePath = (path) => {
    const delay = Math.max(10, 150 - speed)
    for (let i = 0; i < path.length; i++) {
      const t = setTimeout(() => {
        const node = path[i]
        setGrid(prev => {
          const newGrid = [...prev]
          newGrid[node.row] = [...newGrid[node.row]]
          newGrid[node.row][node.col] = { ...newGrid[node.row][node.col], isPath: true }
          return newGrid
        })
        if (i === path.length - 1) setIsRunning(false)
      }, delay * i)
      timeoutRefs.current.push(t)
    }
    if (path.length === 0) setIsRunning(false)
  }

  const start = useCallback(() => {
    if (isRunning) return
    
    // Clear previous results but keep walls
    setGrid(prev => prev.map(r => r.map(node => ({ ...node, isVisited: false, isPath: false }))))

    const algo = algorithmMap[algorithmId]
    if (!algo) return

    const { visitedOrder, path } = algo(grid, START_NODE, END_NODE)
    animate(visitedOrder, path)
  }, [algorithmId, grid, isRunning, animate])

  const reset = useCallback(() => {
    clearTimeouts()
    setIsRunning(false)
    setGrid(createGrid(ROWS, COLS, START_NODE, END_NODE))
  }, [COLS, clearTimeouts])

  useEffect(() => {
    reset()
  }, [algorithmId, reset])

  return {
    grid,
    isRunning,
    speed,
    setSpeed,
    start,
    reset,
    toggleWall
  }
}
