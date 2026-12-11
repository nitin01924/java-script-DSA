function sumTo(number) {
  if (number <= 0) {
    return 0;
  }

  return number + sumTo(number - 1);
}

console.log(sumTo(5)); // 15

// Time: O(n), one call for each number down to zero.
// Space: O(n), because active calls occupy the call stack.
