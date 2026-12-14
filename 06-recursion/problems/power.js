// # Power Using Recursion
//
// ## Problem
// Compute base raised to a non-negative integer exponent. Example: 3^4 -> 81.
//
// ## Approach
// base^exponent = base * base^(exponent - 1); base^0 = 1.
//
// ## Try It Yourself
function powerTryItYourself(base, exponent) {
  // TODO: Reject/handle negative exponents according to a chosen contract.
}

// ## Reference Solution
function power(base, exponent) {
  if (exponent < 0) {
    throw new Error('This reference solution accepts non-negative exponents.');
  }

  if (exponent === 0) {
    return 1;
  }

  return base * power(base, exponent - 1);
}

// ## Explanation
// The exponent shrinks by one until zero. Time: O(n); space: O(n) stack.
// Edge cases: any base to exponent 0 returns 1 in this chosen convention.
// Alternative: exponentiation by squaring reduces time to O(log n).

console.log(power(3, 4)); // 81
console.log(power(7, 0)); // 1
