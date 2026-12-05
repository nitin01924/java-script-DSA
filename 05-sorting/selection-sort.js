function selectionSort(values) {
  const sorted = [...values];

  for (let start = 0; start < sorted.length - 1; start += 1) {
    let smallestIndex = start;

    for (let index = start + 1; index < sorted.length; index += 1) {
      if (sorted[index] < sorted[smallestIndex]) {
        smallestIndex = index;
      }
    }

    [sorted[start], sorted[smallestIndex]] = [sorted[smallestIndex], sorted[start]];
  }

  return sorted;
}

console.log(selectionSort([64, 25, 12, 22, 11]));

// Time: O(n²) because each position scans the remaining unsorted values.
// Space: O(n) because the implementation first copies the input array.
