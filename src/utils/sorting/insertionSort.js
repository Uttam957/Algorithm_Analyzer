/**
 * Insertion Sort — generates animation steps.
 * Steps: compare, swap (shift), sorted
 */
export function insertionSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length

  steps.push({ type: 'sorted', indices: [0], array: [...a] })

  for (let i = 1; i < n; i++) {
    let j = i

    while (j > 0) {
      steps.push({ type: 'compare', indices: [j - 1, j], array: [...a] })

      if (a[j - 1] > a[j]) {
        ;[a[j - 1], a[j]] = [a[j], a[j - 1]]
        steps.push({ type: 'swap', indices: [j - 1, j], array: [...a] })
        j--
      } else {
        break
      }
    }

    steps.push({ type: 'sorted', indices: [j], array: [...a] })
  }

  return steps
}
