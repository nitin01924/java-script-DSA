function recursiveArraySum(values, index = 0) {
  if (index === values.length) {
    return 0;
  }

  return values[index] + recursiveArraySum(values, index + 1);
}

function recursiveIncludes(values, target, index = 0) {
  if (index === values.length) {
    return false;
  }

  return values[index] === target || recursiveIncludes(values, target, index + 1);
}

const expenses = [12, 8, 19, 6];
console.log(recursiveArraySum(expenses)); // 45
console.log(recursiveIncludes(expenses, 19)); // true
console.log(recursiveIncludes(expenses, 7)); // false

// Each function visits at most n values: O(n) time and O(n) call-stack space.
