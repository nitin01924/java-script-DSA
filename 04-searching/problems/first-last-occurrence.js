// # First and Last Occurrence in a Sorted Array
//
// ## Problem
// Return [firstIndex, lastIndex] for target, or [-1, -1] if absent.
// Example: [2, 4, 4, 4, 9], target 4 -> [1, 3]
//
// ## Approach
// Binary search normally stops at a match. Here, save the match and continue
// left for the first occurrence or right for the last occurrence.
//
// ## Try It Yourself
function findRangeTryItYourself(sortedValues, target) {
  // TODO: Run two boundary searches.
}

// ## Reference Solution
function findBoundary(sortedValues, target, findFirst) {
  let low = 0;
  let high = sortedValues.length - 1;
  let answer = -1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);

    if (sortedValues[middle] === target) {
      answer = middle;
      if (findFirst) high = middle - 1;
      else low = middle + 1;
    } else if (sortedValues[middle] < target) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return answer;
}

function findRange(sortedValues, target) {
  return [findBoundary(sortedValues, target, true), findBoundary(sortedValues, target, false)];
}

// ## Explanation
// A match is not final because an earlier/later duplicate may exist. Each search
// still halves the range. Time: O(log n); space: O(1). Empty input returns [-1, -1].
// Common mistake: return immediately after the first match.

console.log(findRange([2, 4, 4, 4, 9], 4)); // [1, 3]
console.log(findRange([2, 4, 4, 4, 9], 7)); // [-1, -1]
