function linearSearch(values, target) {
  for (let index = 0; index < values.length; index += 1) {
    if (values[index] === target) {
      return index;
    }
  }

  return -1;
}

const values = [12, 7, 19, 3, 8];
console.log(linearSearch(values, 19)); // 2
console.log(linearSearch(values, 10)); // -1

// Time: O(n) because the target can be last or missing.
// Space: O(1) because the search stores only an index.
