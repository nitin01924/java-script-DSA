function insertionSort(values) {
  const sorted = [...values];

  for (let index = 1; index < sorted.length; index += 1) {
    const current = sorted[index];
    let previousIndex = index - 1;

    // Shift larger values right to make room for current.
    while (previousIndex >= 0 && sorted[previousIndex] > current) {
      sorted[previousIndex + 1] = sorted[previousIndex];
      previousIndex -= 1;
    }

    sorted[previousIndex + 1] = current;
  }

  return sorted;
}

console.log(insertionSort([9, 5, 1, 4, 3]));

// Time: O(n²) in the worst case; O(n) when the input is already sorted.
// Space: O(n) because the implementation first copies the input array.
