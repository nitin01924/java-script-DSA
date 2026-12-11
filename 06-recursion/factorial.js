function factorial(number) {
  if (number < 0) {
    throw new Error('Factorial is not defined for negative numbers.');
  }

  if (number === 0 || number === 1) {
    return 1;
  }

  return number * factorial(number - 1);
}

console.log(factorial(5)); // 120

// Time: O(n) because factorial calls itself once for each number down to 1.
// Space: O(n) because recursive calls remain on the call stack until returning.
