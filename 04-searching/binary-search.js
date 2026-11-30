function binarySearch(sortedValues, target) {
  let left = 0;
  let right = sortedValues.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    const middleValue = sortedValues[middle];

    if (middleValue === target) {
      return middle;
    }

    if (middleValue < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}

const sortedValues = [2, 5, 8, 12, 16, 23, 38];
console.log(binarySearch(sortedValues, 16)); // 4
console.log(binarySearch(sortedValues, 10)); // -1

// The input must already be sorted in ascending order.
// Time: O(log n) because each loop removes half of the remaining search range.
// Space: O(1) because only left, right, and middle indexes are stored.
