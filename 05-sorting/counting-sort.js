function countingSort(values) {
  if (values.length === 0) return [];

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const counts = Array(maximum - minimum + 1).fill(0);

  for (const value of values) {
    counts[value - minimum] += 1;
  }

  const sorted = [];

  for (let offset = 0; offset < counts.length; offset += 1) {
    for (let count = 0; count < counts[offset]; count += 1) {
      sorted.push(offset + minimum);
    }
  }

  return sorted;
}

console.log(countingSort([4, -2, 2, 8, 3, 3, 1]));

// Time: O(n + k), where k is maximum - minimum + 1. Space: O(n + k).
// Useful only when the integer range is reasonably small; this simple version
// is not stable because it does not preserve original positions of equal values.
