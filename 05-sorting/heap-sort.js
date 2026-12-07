function siftDown(values, root, end) {
  let parent = root;

  while (parent * 2 + 1 <= end) {
    let child = parent * 2 + 1;

    if (child + 1 <= end && values[child + 1] > values[child]) {
      child += 1;
    }

    if (values[parent] >= values[child]) {
      return;
    }

    [values[parent], values[child]] = [values[child], values[parent]];
    parent = child;
  }
}

function heapSort(values) {
  const sorted = [...values];

  for (let parent = Math.floor(sorted.length / 2) - 1; parent >= 0; parent -= 1) {
    siftDown(sorted, parent, sorted.length - 1);
  }

  for (let end = sorted.length - 1; end > 0; end -= 1) {
    [sorted[0], sorted[end]] = [sorted[end], sorted[0]];
    siftDown(sorted, 0, end - 1);
  }

  return sorted;
}

console.log(heapSort([16, 4, 10, 14, 7, 9, 3, 2, 8, 1]));

// Build a max heap, then place its maximum at the final unsorted position.
// Time: O(n log n) in best/average/worst cases. Extra space: O(n) for the copy.
// The underlying in-place heap algorithm uses O(1) extra space and is not stable.
