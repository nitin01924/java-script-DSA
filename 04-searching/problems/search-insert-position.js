// # Search Insert Position
//
// ## Problem
// In a sorted array of distinct values, return target's index or the index where
// it should be inserted to keep order. Example: [3, 8, 12, 17], 10 -> 2.
//
// ## Try It Yourself
function searchInsertTryItYourself(sortedValues, target) {
  // TODO: Return the final low boundary when no exact match exists.
}

// ## Reference Solution
function searchInsert(sortedValues, target) {
  let low = 0;
  let high = sortedValues.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);

    if (sortedValues[middle] === target) return middle;
    if (sortedValues[middle] < target) low = middle + 1;
    else high = middle - 1;
  }

  return low;
}

// ## Explanation
// When the range is empty, `low` is exactly the first valid position after all
// smaller values. Time: O(log n); space: O(1). It handles insertion at 0 or n.
// Alternative: use lower bound; they express the same idea for this problem.

console.log(searchInsert([3, 8, 12, 17], 10)); // 2
console.log(searchInsert([3, 8, 12, 17], 1)); // 0
console.log(searchInsert([3, 8, 12, 17], 25)); // 4
