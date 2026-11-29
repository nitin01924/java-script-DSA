// # Valid Palindrome
//
// ## Problem
// Return whether text reads the same forward and backward after ignoring case and
// non-alphanumeric characters. Example: 'Never odd, or even.' -> true.
//
// ## Try It Yourself
function isPalindromeTryItYourself(text) {
  // TODO: Normalize, then compare from both ends.
}

// ## Reference Solution
function isPalindrome(text) {
  const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = normalized.length - 1;

  while (left < right) {
    if (normalized[left] !== normalized[right]) {
      return false;
    }

    left += 1;
    right -= 1;
  }

  return true;
}

// ## Explanation
// Two pointers compare mirrored characters; a mismatch proves it is not a
// palindrome. Time: O(n). Space: O(n) here for normalized text.
// Common mistake: forgetting the problem's normalization rule.

console.log(isPalindrome('Never odd, or even.')); // true
console.log(isPalindrome('DSA')); // false
