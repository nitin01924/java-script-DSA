// # Reverse a String
//
// ## Problem
// Return a string with its characters in reverse order. Example: 'planet' -> 'tenalp'.
//
// ## Try It Yourself
function reverseStringTryItYourself(text) {
  // TODO: Traverse from right to left.
}

// ## Reference Solution
function reverseString(text) {
  const characters = [];

  for (let index = text.length - 1; index >= 0; index -= 1) {
    characters.push(text[index]);
  }

  return characters.join('');
}

// ## Explanation
// Read the final character first and collect it into a new result because strings
// are immutable. Time: O(n). Space: O(n) for the result characters.
// Edge cases: '' and one character return unchanged. Avoid mutating assumptions.

console.log(reverseString('planet')); // tenalp
console.log(reverseString('')); // ''
