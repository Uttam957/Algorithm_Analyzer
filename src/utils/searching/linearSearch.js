/**
 * Linear Search — generates animation steps.
 * Steps: searching, found/not-found
 */
export function linearSearchSteps(arr, target) {
  const steps = []

  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: 'searching', indices: [i], array: [...arr] })

    if (arr[i] === target) {
      steps.push({ type: 'found', indices: [i], array: [...arr] })
      return steps
    }
  }

  steps.push({ type: 'not-found', indices: [], array: [...arr] })
  return steps
}
