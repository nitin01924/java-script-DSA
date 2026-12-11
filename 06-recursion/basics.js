function countDown(number) {
  if (number < 0) {
    return;
  }

  console.log(number);
  countDown(number - 1);
}

countDown(3);

// Base case: number is less than 0, so calls stop.
// Time: O(n) for a starting number n because one call is made per number.
// Space: O(n) because n active calls can be on the call stack.
