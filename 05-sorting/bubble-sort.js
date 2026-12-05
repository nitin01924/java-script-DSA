function bubbleSort(values) {
  const sorted = [...values]; // Keep the caller's array unchanged.

  for (let end = sorted.length - 1; end > 0; end -= 1) {
    let swapped = false;

    for (let index = 0; index < end; index += 1) {
      if (sorted[index] > sorted[index + 1]) {
        [sorted[index], sorted[index + 1]] = [sorted[index + 1], sorted[index]];
        swapped = true;
      }
    }

    if (!swapped) break;
  }

  return sorted;
}

console.log(bubbleSort([5, 1, 4, 2, 8]));

// Time: O(n²) in the worst case because nested passes compare many pairs.
// Space: O(n) here because [...values] creates a copy; in-place bubble sort is O(1) extra.
