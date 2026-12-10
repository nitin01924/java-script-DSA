// # Sort Colors (0, 1, 2)
//
// ## Problem
// Sort an array containing only 0, 1, and 2 in one pass. Example: [2, 0, 2, 1, 1, 0].
//
// ## Approach
// Keep three regions: 0s before `low`, unknown values from `current` to `high`,
// and 2s after `high`. This is the Dutch National Flag algorithm.
//
// ## Try It Yourself
function sortColorsTryItYourself(values) {
  // TODO: Swap 0 left, 2 right, and advance only when current is resolved.
}

// ## Reference Solution
function sortColors(values) {
  const sorted = [...values];
  let low = 0;
  let current = 0;
  let high = sorted.length - 1;

  while (current <= high) {
    if (sorted[current] === 0) {
      [sorted[low], sorted[current]] = [sorted[current], sorted[low]];
      low += 1;
      current += 1;
    } else if (sorted[current] === 2) {
      [sorted[high], sorted[current]] = [sorted[current], sorted[high]];
      high -= 1;
    } else {
      current += 1;
    }
  }

  return sorted;
}

// ## Explanation
// Do not advance `current` after swapping a 2 from the right: its replacement is
// still unknown. Time: O(n); extra algorithm space: O(1), plus O(n) copy here.
// Alternative: counting three values, also O(n), but needs a second write pass.

console.log(sortColors([2, 0, 2, 1, 1, 0])); // [0, 0, 1, 1, 2, 2]
