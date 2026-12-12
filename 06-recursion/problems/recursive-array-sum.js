// # Recursive Array Sum
//
// ## Problem
// Return the sum of all numeric values using recursion. Example: [5, 8, 2] -> 15.
//
// ## Understanding the Problem
// The smaller problem is “sum everything after the current index.” An index equal
// to length means there are no values left, so its sum is 0.
//
// ## Try It Yourself
function recursiveSumTryItYourself(values, index = 0) {
  // TODO: Write a base case and a recursive case.
}

// ## Reference Solution
function recursiveSum(values, index = 0) {
  if (index === values.length) {
    return 0;
  }

  return values[index] + recursiveSum(values, index + 1);
}

// ## Explanation
// Each call contributes one value then delegates the remaining suffix. Time: O(n).
// Space: O(n) for n stack frames. Empty input returns 0.
// Common mistake: use index > length, which reads values[length] first.
// Alternative: a loop is O(n) time and O(1) extra space.

console.log(recursiveSum([5, 8, 2])); // 15
console.log(recursiveSum([])); // 0
