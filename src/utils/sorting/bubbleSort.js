/**
 * Bubble Sort — generates animation steps.
 * Each step is: { type: 'compare'|'swap'|'sorted', indices: [i, j] }
 */
export function bubbleSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Compare step
      steps.push({ type: 'compare', indices: [j, j + 1], array: [...a] })

      if (a[j] > a[j + 1]) {
        // Swap step
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        steps.push({ type: 'swap', indices: [j, j + 1], array: [...a] })
      }
    }
    // Mark the last unsorted element as sorted
    steps.push({ type: 'sorted', indices: [n - i - 1], array: [...a] })
  }
  // Mark the first element as sorted
  steps.push({ type: 'sorted', indices: [0], array: [...a] })

  return steps
}
