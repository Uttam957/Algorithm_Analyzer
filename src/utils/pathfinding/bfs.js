/**
 * Breadth-First Search for grid pathfinding.
 * Returns { visitedOrder, path } arrays of {row, col} objects.
 */
export function bfs(grid, startNode, endNode) {
  const visitedOrder = []
  const rows = grid.length
  const cols = grid[0].length
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false))
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null))

  const queue = [startNode]
  visited[startNode.row][startNode.col] = true

  const directions = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
  ]

  while (queue.length > 0) {
    const current = queue.shift()
    visitedOrder.push({ row: current.row, col: current.col })

    // Found the end node
    if (current.row === endNode.row && current.col === endNode.col) {
      return { visitedOrder, path: reconstructPath(prev, endNode) }
    }

    for (const [dr, dc] of directions) {
      const nr = current.row + dr
      const nc = current.col + dc

      if (
        nr >= 0 && nr < rows &&
        nc >= 0 && nc < cols &&
        !visited[nr][nc] &&
        !grid[nr][nc].isWall
      ) {
        visited[nr][nc] = true
        prev[nr][nc] = { row: current.row, col: current.col }
        queue.push({ row: nr, col: nc })
      }
    }
  }

  return { visitedOrder, path: [] }
}

/**
 * Reconstructs the shortest path from end to start using the prev array.
 */
function reconstructPath(prev, endNode) {
  const path = []
  let current = endNode

  while (prev[current.row][current.col] !== null) {
    path.unshift({ row: current.row, col: current.col })
    current = prev[current.row][current.col]
  }

  // Add the start node
  path.unshift({ row: current.row, col: current.col })
  return path
}
