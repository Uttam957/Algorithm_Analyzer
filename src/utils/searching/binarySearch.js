/**
 * Binary Search — generates animation steps.
 * Requires a sorted array. Steps: range, searching, found/not-found
 */
export function binarySearchSteps(arr, target) {
  const steps = []
  let low = 0
  let high = arr.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    // Highlight the current search range
    steps.push({
      type: 'range',
      indices: [low, high],
      mid,
      array: [...arr],
    })

    // Highlight the mid element being checked
    steps.push({ type: 'searching', indices: [mid], array: [...arr] })

    if (arr[mid] === target) {
      steps.push({ type: 'found', indices: [mid], array: [...arr] })
      return steps
    } else if (arr[mid] < target) {
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  steps.push({ type: 'not-found', indices: [], array: [...arr] })
  return steps
}
