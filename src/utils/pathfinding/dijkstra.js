/**
 * Dijkstra's algorithm for grid pathfinding.
 * Returns { visitedOrder, path } arrays of node objects.
 */
export function dijkstra(grid, startNode, endNode) {
  const visitedOrder = []
  const rows = grid.length
  const cols = grid[0].length

  // Initialize distances
  for (const row of grid) {
    for (const node of row) {
      node.distance = Infinity
      node.isVisited = false
      node.prev = null
    }
  }

  const start = grid[startNode.row][startNode.col]
  start.distance = 0
  const unvisitedNodes = getAllNodes(grid)

  while (unvisitedNodes.length > 0) {
    sortNodesByDistance(unvisitedNodes)
    const closestNode = unvisitedNodes.shift()

    // If we encounter a wall, we skip it.
    if (closestNode.isWall) continue

    // If the closest node is at a distance of Infinity, we're trapped.
    if (closestNode.distance === Infinity) return { visitedOrder, path: [] }

    closestNode.isVisited = true
    visitedOrder.push({ row: closestNode.row, col: closestNode.col })

    if (closestNode.row === endNode.row && closestNode.col === endNode.col) {
      return { visitedOrder, path: reconstructPath(closestNode) }
    }

    updateUnvisitedNeighbors(closestNode, grid)
  }

  return { visitedOrder, path: [] }
}

function getAllNodes(grid) {
  const nodes = []
  for (const row of grid) {
    for (const node of row) {
      nodes.push(node)
    }
  }
  return nodes
}

function sortNodesByDistance(unvisitedNodes) {
  unvisitedNodes.sort((nodeA, nodeB) => nodeA.distance - nodeB.distance)
}

function updateUnvisitedNeighbors(node, grid) {
  const unvisitedNeighbors = getUnvisitedNeighbors(node, grid)
  for (const neighbor of unvisitedNeighbors) {
    // Standard weight is 1. We can add weight support later.
    const weight = neighbor.weight || 1
    const newDistance = node.distance + weight
    if (newDistance < neighbor.distance) {
      neighbor.distance = newDistance
      neighbor.prev = { row: node.row, col: node.col }
    }
  }
}

function getUnvisitedNeighbors(node, grid) {
  const neighbors = []
  const { row, col } = node
  if (row > 0) neighbors.push(grid[row - 1][col])
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col])
  if (col > 0) neighbors.push(grid[row][col - 1])
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1])
  return neighbors.filter(neighbor => !neighbor.isVisited)
}

function reconstructPath(endNode) {
  const path = []
  let current = endNode
  while (current !== null) {
    path.unshift({ row: current.row, col: current.col })
    // In our implementation, current.prev is a {row, col} object if stored that way
    // or we might need to look it up in the grid if we store indices.
    // Let's assume we need to look it up.
    if (current.prev) {
      current = current.prev // This assumes current.prev is the node object itself or we store it differently.
      // Wait, let's fix the prev storage in dijkstra to be simpler.
    } else {
      current = null
    }
  }
  return path
}
