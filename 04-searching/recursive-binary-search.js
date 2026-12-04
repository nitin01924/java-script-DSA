function recursiveBinarySearch(sortedValues, target, low = 0, high = sortedValues.length - 1) {
  if (low > high) {
    return -1;
  }

  const middle = Math.floor((low + high) / 2);

  if (sortedValues[middle] === target) {
    return middle;
  }

  if (sortedValues[middle] < target) {
    return recursiveBinarySearch(sortedValues, target, middle + 1, high);
  }

  return recursiveBinarySearch(sortedValues, target, low, middle - 1);
}

const values = [3, 8, 12, 17, 24, 31, 45, 52, 67];
console.log(recursiveBinarySearch(values, 45)); // 6
console.log(recursiveBinarySearch(values, 18)); // -1

// Time: O(log n), because every call halves the candidate range.
// Space: O(log n), because recursive calls remain on the call stack.
