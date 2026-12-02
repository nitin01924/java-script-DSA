// Lower bound: first index with value >= target. It is also the insertion index.
function lowerBound(sortedValues, target) {
  let low = 0;
  let high = sortedValues.length;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);

    if (sortedValues[middle] < target) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }

  return low;
}

// Upper bound: first index with value > target.
function upperBound(sortedValues, target) {
  let low = 0;
  let high = sortedValues.length;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);

    if (sortedValues[middle] <= target) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }

  return low;
}

const values = [2, 4, 4, 4, 9, 12];
console.log(lowerBound(values, 4)); // 1
console.log(upperBound(values, 4)); // 4
console.log(lowerBound(values, 7)); // 4: where 7 should be inserted

// Each function is O(log n) time and O(1) extra space; it halves a sorted range.
