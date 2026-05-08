/**
 * A* search algorithm for grid pathfinding.
 * Uses Manhattan distance heuristic.
 */
export function astar(grid, startNode, endNode) {
  const visitedOrder = []
  const rows = grid.length
  const cols = grid[0].length

  const start = grid[startNode.row][startNode.col]
  const end = grid[endNode.row][endNode.col]

  // Initialize
  for (const row of grid) {
    for (const node of row) {
      node.g = Infinity // Distance from start
      node.h = calculateHeuristic(node, end) // Distance to end
      node.f = Infinity // g + h
      node.isVisited = false
      node.prev = null
    }
  }

  start.g = 0
  start.f = start.h
  
  const openSet = [start]

  while (openSet.length > 0) {
    // Sort by f score
    openSet.sort((a, b) => a.f - b.f)
    const current = openSet.shift()

    if (current.isWall) continue
    if (current.isVisited) continue

    current.isVisited = true
    visitedOrder.push({ row: current.row, col: current.col })

    if (current.row === endNode.row && current.col === endNode.col) {
      return { visitedOrder, path: reconstructPath(current, grid) }
    }

    const neighbors = getNeighbors(current, grid)
    for (const neighbor of neighbors) {
      if (neighbor.isVisited || neighbor.isWall) continue

      const weight = neighbor.weight || 1
      const tentativeG = current.g + weight

      if (tentativeG < neighbor.g) {
        neighbor.prev = { row: current.row, col: current.col }
        neighbor.g = tentativeG
        neighbor.f = neighbor.g + neighbor.h
        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor)
        }
      }
    }
  }

  return { visitedOrder, path: [] }
}

function calculateHeuristic(nodeA, nodeB) {
  // Manhattan distance
  return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col)
}

function getNeighbors(node, grid) {
  const neighbors = []
  const { row, col } = node
  if (row > 0) neighbors.push(grid[row - 1][col])
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col])
  if (col > 0) neighbors.push(grid[row][col - 1])
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1])
  return neighbors
}

function reconstructPath(node, grid) {
  const path = []
  let current = node
  while (current !== null) {
    path.unshift({ row: current.row, col: current.col })
    if (current.prev) {
      current = grid[current.prev.row][current.prev.col]
    } else {
      current = null
    }
  }
  return path
}
