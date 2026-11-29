// # Character Frequency
//
// ## Problem
// Count each character in a string. Example: 'coffee' -> c:1, o:1, f:2, e:2.
//
// ## Try It Yourself
function countCharactersTryItYourself(text) {
  // TODO: Use one pass and a Map.
}

// ## Reference Solution
function countCharacters(text) {
  const counts = new Map();

  for (const character of text) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }

  return counts;
}

// ## Explanation
// A Map stores each character's running count. Time: O(n); space: O(k), where
// k is the number of distinct characters. Decide before coding whether case or
// whitespace should be normalized/ignored.

console.log([...countCharacters('coffee')]);
