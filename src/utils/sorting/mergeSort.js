/**
 * Merge Sort — generates animation steps.
 * Steps: compare, overwrite (for merging), sorted
 */
export function mergeSortSteps(arr) {
  const steps = []
  const a = [...arr]

  function mergeSort(array, start) {
    if (array.length <= 1) return array

    const mid = Math.floor(array.length / 2)
    const left = mergeSort(array.slice(0, mid), start)
    const right = mergeSort(array.slice(mid), start + mid)

    return merge(left, right, start)
  }

  function merge(left, right, start) {
    const result = []
    let i = 0
    let j = 0

    while (i < left.length && j < right.length) {
      steps.push({
        type: 'compare',
        indices: [start + i + result.length - i, start + left.length + j],
        array: [...a],
      })

      if (left[i] <= right[j]) {
        result.push(left[i])
        i++
      } else {
        result.push(right[j])
        j++
      }
    }

    const merged = [...result, ...left.slice(i), ...right.slice(j)]

    // Apply merged portion to main array and record step
    for (let k = 0; k < merged.length; k++) {
      a[start + k] = merged[k]
      steps.push({
        type: 'overwrite',
        indices: [start + k],
        array: [...a],
        value: merged[k],
      })
    }

    return merged
  }

  mergeSort(a, 0)

  // Mark all as sorted
  for (let i = 0; i < a.length; i++) {
    steps.push({ type: 'sorted', indices: [i], array: [...a] })
  }

  return steps
}
