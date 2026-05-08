/**
 * Centralized metadata for all algorithms.
 * Includes descriptions, pseudocode, time/space complexity, and category info.
 */

export const ALGORITHM_CATEGORIES = [
  {
    id: 'sorting',
    name: 'Sorting',
    icon: 'ArrowUpDown',
    color: 'from-primary-500 to-primary-700',
    description: 'Visualize how different sorting algorithms rearrange elements.',
  },
  {
    id: 'searching',
    name: 'Searching',
    icon: 'Search',
    color: 'from-cyber-400 to-cyber-500',
    description: 'Watch step-by-step how search algorithms find target values.',
  },
  {
    id: 'pathfinding',
    name: 'Pathfinding',
    icon: 'Route',
    color: 'from-accent-400 to-accent-600',
    description: 'Explore graph traversal and shortest-path algorithms on a grid.',
  },
]

export const ALGORITHMS = {
  // ===== SORTING ALGORITHMS =====
  bubbleSort: {
    id: 'bubbleSort',
    name: 'Bubble Sort',
    category: 'sorting',
    description:
      'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `for i = 0 to n-1:
  for j = 0 to n-i-2:
    if arr[j] > arr[j+1]:
      swap(arr[j], arr[j+1])`,
  },
  selectionSort: {
    id: 'selectionSort',
    name: 'Selection Sort',
    category: 'sorting',
    description:
      'Selection Sort divides the input into a sorted and unsorted region. It repeatedly selects the smallest (or largest) element from the unsorted region and moves it to the end of the sorted region.',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: false,
    pseudocode: `for i = 0 to n-1:
  minIdx = i
  for j = i+1 to n:
    if arr[j] < arr[minIdx]:
      minIdx = j
  swap(arr[i], arr[minIdx])`,
  },
  insertionSort: {
    id: 'insertionSort',
    name: 'Insertion Sort',
    category: 'sorting',
    description:
      'Insertion Sort builds the final sorted array one item at a time. It picks each element and inserts it into its correct position within the already-sorted portion of the array.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `for i = 1 to n:
  key = arr[i]
  j = i - 1
  while j >= 0 and arr[j] > key:
    arr[j+1] = arr[j]
    j = j - 1
  arr[j+1] = key`,
  },
  mergeSort: {
    id: 'mergeSort',
    name: 'Merge Sort',
    category: 'sorting',
    description:
      'Merge Sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves back together.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    pseudocode: `mergeSort(arr, l, r):
  if l < r:
    m = (l + r) / 2
    mergeSort(arr, l, m)
    mergeSort(arr, m+1, r)
    merge(arr, l, m, r)`,
  },
  quickSort: {
    id: 'quickSort',
    name: 'Quick Sort',
    category: 'sorting',
    description:
      'Quick Sort selects a pivot element and partitions the array around it. Elements smaller than the pivot go left, larger go right. It then recursively sorts the partitions.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    pseudocode: `quickSort(arr, low, high):
  if low < high:
    pi = partition(arr, low, high)
    quickSort(arr, low, pi - 1)
    quickSort(arr, pi + 1, high)

partition(arr, low, high):
  pivot = arr[high]
  i = low - 1
  for j = low to high - 1:
    if arr[j] < pivot:
      i++; swap(arr[i], arr[j])
  swap(arr[i+1], arr[high])
  return i + 1`,
  },

  // ===== SEARCHING ALGORITHMS =====
  linearSearch: {
    id: 'linearSearch',
    name: 'Linear Search',
    category: 'searching',
    description:
      'Linear Search sequentially checks each element of the list until a match is found or the whole list has been searched. It works on both sorted and unsorted arrays.',
    timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `for i = 0 to n:
  if arr[i] == target:
    return i
return -1`,
  },
  binarySearch: {
    id: 'binarySearch',
    name: 'Binary Search',
    category: 'searching',
    description:
      'Binary Search finds the position of a target value within a sorted array. It compares the target to the middle element and eliminates half of the remaining elements each step.',
    timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `low = 0, high = n - 1
while low <= high:
  mid = (low + high) / 2
  if arr[mid] == target:
    return mid
  else if arr[mid] < target:
    low = mid + 1
  else:
    high = mid - 1
return -1`,
  },

  // ===== PATHFINDING ALGORITHMS =====
  bfs: {
    id: 'bfs',
    name: 'BFS (Breadth-First)',
    category: 'pathfinding',
    description:
      'Breadth-First Search explores all neighbor nodes at the present depth before moving to nodes at the next depth level. It guarantees the shortest path in an unweighted graph.',
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `BFS(start, end):
  queue = [start]
  visited = {start}
  while queue is not empty:
    node = queue.dequeue()
    if node == end: return path
    for neighbor of node.neighbors:
      if neighbor not in visited:
        visited.add(neighbor)
        neighbor.prev = node
        queue.enqueue(neighbor)`,
  },
  dfs: {
    id: 'dfs',
    name: 'DFS (Depth-First)',
    category: 'pathfinding',
    description:
      'Depth-First Search explores as far as possible along each branch before backtracking. It does not guarantee the shortest path but is useful for maze generation and topological sorting.',
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `DFS(start, end):
  stack = [start]
  visited = {start}
  while stack is not empty:
    node = stack.pop()
    if node == end: return path
    for neighbor of node.neighbors:
      if neighbor not in visited:
        visited.add(neighbor)
        neighbor.prev = node
        stack.push(neighbor)`,
  },
  dijkstra: {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'pathfinding',
    description:
      "Dijkstra's Algorithm finds the shortest path between nodes in a graph. It works by visiting nodes in order of their distance from the start, ensuring that once a node is visited, the shortest path to it is known.",
    timeComplexity: { best: 'O(V+E)', average: 'O(E log V)', worst: 'O(E log V)' },
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `Dijkstra(start, end):
  dist[start] = 0
  pq = { (0, start) }
  while pq is not empty:
    (d, u) = pq.pop()
    if u == end: return path
    for each neighbor v of u:
      if dist[u] + weight(u,v) < dist[v]:
        dist[v] = dist[u] + weight(u,v)
        v.prev = u
        pq.push( (dist[v], v) )`,
  },
  astar: {
    id: 'astar',
    name: 'A* Search',
    category: 'pathfinding',
    description:
      "A* is an informed search algorithm that uses both the actual distance from the start (g-score) and an estimated distance to the goal (h-score) to find the shortest path efficiently.",
    timeComplexity: { best: 'O(V+E)', average: 'O(E)', worst: 'O(E)' }, // Heuristic dependent
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `A*(start, end):
  start.g = 0; start.f = heuristic(start, end)
  openSet = { start }
  while openSet is not empty:
    current = openSet.nodeWithMinF()
    if current == end: return path
    for neighbor of current:
      tentativeG = current.g + weight(current, neighbor)
      if tentativeG < neighbor.g:
        neighbor.prev = current
        neighbor.g = tentativeG
        neighbor.f = neighbor.g + heuristic(neighbor, end)
        if neighbor not in openSet: openSet.add(neighbor)`,
  },
}

/**
 * Helper to get algorithms filtered by category.
 */
export function getAlgorithmsByCategory(category) {
  return Object.values(ALGORITHMS).filter(algo => algo.category === category)
}
