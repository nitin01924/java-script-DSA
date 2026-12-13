function fibonacci(number) {
  if (number < 0) {
    throw new Error('The position must be zero or greater.');
  }

  if (number <= 1) {
    return number;
  }

  return fibonacci(number - 1) + fibonacci(number - 2);
}

console.log(fibonacci(7)); // 13

// This intentionally demonstrates naive recursion.
// Time: O(2^n) approximately because many earlier values are computed repeatedly.
// Space: O(n) because the deepest chain of calls is proportional to n.
// Later, dynamic programming will remove the repeated work.
