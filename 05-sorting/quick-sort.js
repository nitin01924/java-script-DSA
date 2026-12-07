function quickSort(values) {
  if (values.length <= 1) {
    return values;
  }

  const pivot = values[Math.floor(values.length / 2)];
  const less = [];
  const equal = [];
  const greater = [];

  for (const value of values) {
    if (value < pivot) less.push(value);
    else if (value > pivot) greater.push(value);
    else equal.push(value);
  }

  return [...quickSort(less), ...equal, ...quickSort(greater)];
}

console.log(quickSort([29, 10, 14, 37, 13, 29]));

// The pivot partitions values into smaller, equal, and larger groups.
// Average time: O(n log n); worst: O(n²) with repeatedly unbalanced partitions.
// Space: O(n) in this readable non-in-place version, plus recursion stack.
