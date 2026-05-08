/**
 * Selection Sort — generates animation steps.
 * Steps: compare, swap, sorted
 */
export function selectionSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i

    for (let j = i + 1; j < n; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j], array: [...a] })

      if (a[j] < a[minIdx]) {
        minIdx = j
      }
    }

    if (minIdx !== i) {
      ;[a[i], a[minIdx]] = [a[minIdx], a[i]]
      steps.push({ type: 'swap', indices: [i, minIdx], array: [...a] })
    }

    steps.push({ type: 'sorted', indices: [i], array: [...a] })
  }

  steps.push({ type: 'sorted', indices: [n - 1], array: [...a] })
  return steps
}
