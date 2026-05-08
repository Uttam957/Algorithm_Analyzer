/**
 * Random maze generator.
 * Randomly populates walls in the grid.
 */
export function generateRandomMaze(grid, startNode, endNode) {
  const newGrid = grid.map(row => 
    row.map(node => ({
      ...node,
      isWall: false,
      isVisited: false,
      isPath: false
    }))
  )

  for (let r = 0; r < newGrid.length; r++) {
    for (let c = 0; c < newGrid[0].length; c++) {
      if (
        (r === startNode.row && c === startNode.col) ||
        (r === endNode.row && c === endNode.col)
      ) {
        continue
      }
      if (Math.random() < 0.3) {
        newGrid[r][c].isWall = true
      }
    }
  }

  return newGrid
}
