/**
 * Quick Sort — generates animation steps.
 * Steps: compare, swap, pivot, sorted
 */
export function quickSortSteps(arr) {
  const steps = []
  const a = [...arr]

  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high)
      steps.push({ type: 'sorted', indices: [pi], array: [...a] })
      quickSort(low, pi - 1)
      quickSort(pi + 1, high)
    } else if (low >= 0 && low < a.length) {
      steps.push({ type: 'sorted', indices: [low], array: [...a] })
    }
  }

  function partition(low, high) {
    const pivot = a[high]
    steps.push({ type: 'pivot', indices: [high], array: [...a] })
    let i = low - 1

    for (let j = low; j < high; j++) {
      steps.push({ type: 'compare', indices: [j, high], array: [...a] })

      if (a[j] < pivot) {
        i++
        ;[a[i], a[j]] = [a[j], a[i]]
        steps.push({ type: 'swap', indices: [i, j], array: [...a] })
      }
    }

    ;[a[i + 1], a[high]] = [a[high], a[i + 1]]
    steps.push({ type: 'swap', indices: [i + 1, high], array: [...a] })

    return i + 1
  }

  quickSort(0, a.length - 1)
  return steps
}
