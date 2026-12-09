function bucketSort(values, bucketCount = 5) {
  if (values.length <= 1) return [...values];

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = maximum - minimum + 1;
  const buckets = Array.from({ length: bucketCount }, () => []);

  for (const value of values) {
    const index = Math.min(bucketCount - 1, Math.floor(((value - minimum) / range) * bucketCount));
    buckets[index].push(value);
  }

  return buckets.flatMap((bucket) => bucket.sort((a, b) => a - b));
}

console.log(bucketSort([42, 32, 33, 52, 37, 47, 51]));

// Time is O(n + k) on average for uniformly distributed values, but can reach
// O(n²) if one bucket receives almost all items. Space: O(n + k).
