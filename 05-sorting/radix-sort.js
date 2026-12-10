function radixSort(values) {
  if (values.some((value) => value < 0)) {
    throw new Error('This introductory radix sort supports non-negative integers only.');
  }

  let sorted = [...values];
  const maximum = Math.max(0, ...sorted);

  for (let place = 1; Math.floor(maximum / place) > 0; place *= 10) {
    const buckets = Array.from({ length: 10 }, () => []);

    for (const value of sorted) {
      const digit = Math.floor(value / place) % 10;
      buckets[digit].push(value);
    }

    sorted = buckets.flat();
  }

  return sorted;
}

console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66]));

// Stable bucketing by ones, tens, then higher places keeps earlier digit order.
// Time: O(d(n + k)); space: O(n + k), where d is digit count and k is 10 buckets.
