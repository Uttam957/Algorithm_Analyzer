/**
 * Generates a random array of integers between min and max.
 */
export function generateRandomArray(size, min = 10, max = 400) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  )
}

/**
 * Generates a sorted array for binary search testing.
 */
export function generateSortedArray(size, min = 10, max = 400) {
  const arr = generateRandomArray(size, min, max)
  return arr.sort((a, b) => a - b)
}

/**
 * Delay helper for async animations.
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Creates initial pathfinding grid.
 * Each node: { row, col, isStart, isEnd, isWall, isVisited, isPath }
 */
export function createGrid(rows, cols, startNode, endNode) {
  const grid = []
  for (let r = 0; r < rows; r++) {
    const row = []
    for (let c = 0; c < cols; c++) {
      row.push({
        row: r,
        col: c,
        isStart: r === startNode.row && c === startNode.col,
        isEnd: r === endNode.row && c === endNode.col,
        isWall: false,
        isVisited: false,
        isPath: false,
        distance: Infinity,
        prev: null,
      })
    }
    grid.push(row)
  }
  return grid
}

/**
 * Gets valid neighbors for pathfinding (up, down, left, right).
 */
export function getNeighbors(grid, node) {
  const { row, col } = node
  const neighbors = []
  if (row > 0) neighbors.push(grid[row - 1][col])
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col])
  if (col > 0) neighbors.push(grid[row][col - 1])
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1])
  return neighbors
}
