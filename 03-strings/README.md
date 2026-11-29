# Strings

## What is it?

A string is an ordered sequence of characters used for text such as names, words, identifiers, and sentences.

## Why is it important?

Many DSA problems require you to scan, compare, count, search, reverse, or transform characters.

## Core concepts

- Character indexing and traversal.
- String length and character comparison.
- Immutability in JavaScript.
- Frequency counting and normalized input.
- Two-pointer and sliding-window patterns.

## Examples

```js
const word = 'code';
console.log(word[0]);      // 'c'
console.log(word.length);  // 4
```

## JavaScript notes

JavaScript strings are immutable. Assigning `word[0] = 'C'` does not change `word`; instead, use a method or array that creates a new value.

String methods such as `slice()`, `toLowerCase()`, `trim()`, `replace()`, and `split()` return new values and do not modify the original string.

## Time Complexity

- Direct character access by index: `O(1)`.
- Single traversal or frequency counting: `O(n)`.
- Reversing or creating a normalized string: normally `O(n)`.
- Comparing a string through a character-by-character loop: `O(n)`.

## Space Complexity

- Comparing characters with a fixed number of pointers or counters: `O(1)` extra space.
- Frequency maps and arrays: `O(k)` or `O(n)` depending on the character set and input size.
- Reversed, split, or normalized copies: usually `O(n)`.

## Common mistakes

- Trying to mutate a character in place.
- Ignoring case, whitespace, or punctuation required by the problem.
- Using `substring()` or `slice()` incorrectly when the end index is exclusive.
- Assuming that every Unicode character is one JavaScript UTF-16 code unit.
- Rebuilding a large string with repeated concatenation in a loop without considering intermediate work.

## Important things to remember

Before coding, decide exactly what counts as a character and what makes two strings equal. Normalize input only when the problem permits it.

## Practice

Run `basics.js` and `traversal.js`, study `string-algorithms.js`, and then solve the problems in `problems/`.

## Overview

Strings are ordered text values. DSA string problems often resemble array traversal, but JavaScript strings cannot be changed character by character. Build a new string or convert the string to a mutable array when an algorithm needs to modify positions.

## How it works and terminology

For `const word = 'code'`, indexes are `0` through `3`. `word[0]` is `'c'`, `word.length` is `4`, and `word.slice(1, 3)` is `'od'` because the starting index is inclusive and the ending index is exclusive.

| Operation | Meaning | Typical cost | Example |
| --- | --- | --- | --- |
| Access | Read a character at a known index | `O(1)` | `word[0]` |
| Traverse | Visit every character | `O(n)` | `for (const char of word)` |
| Search | Find text or a character | Often `O(n)` in a basic loop | `word.includes('o')` |
| Slice | Copy part of a string | `O(k)` | `word.slice(1, 3)` |
| Normalize | Change case or remove characters | `O(n)` | `word.toLowerCase()` |
| Reverse | Create the characters in reverse | `O(n)` | Two pointers or `Array.from(word).reverse()` |

## Core operations and examples

```js
const label = 'Level';

console.log(label[0]);           // 'L'
console.log(label.slice(1, 4));  // 'eve'
console.log(label.toLowerCase()); // 'level'
console.log(label === 'level');  // false without normalization

for (let index = 0; index < label.length; index += 1) {
  console.log(index, label[index]);
}

for (const char of label) {
  console.log(char);
}
```

Use `for...of` when reading characters naturally. Use indexed loops when the index or a two-pointer boundary is part of the algorithm.

## JavaScript representation

Useful string methods include:

- `length` for the number of UTF-16 code units.
- `charAt(index)` and `text[index]` for character access.
- `slice(start, end)` for copying a section.
- `includes(value)`, `startsWith(value)`, and `endsWith(value)` for checks.
- `toLowerCase()` and `toUpperCase()` for normalization.
- `trim()` for removing surrounding whitespace.
- `split(separator)` for producing an array of parts.
- `replace(...)` and `replaceAll(...)` for creating transformed text.

For ordinary ASCII-focused DSA exercises, `text.split('')` is convenient because it creates a mutable array. For better Unicode iteration, prefer `for...of` or `Array.from(text)`, then apply the algorithm's character rules explicitly.

## Examples and patterns

- **Traversal:** Visit each character once to count, search, or transform it.
- **Frequency counting:** Use `Map` or an object to track character counts in `O(n)` time.
- **Reversing:** Use two pointers on a mutable array or build a result while walking backward.
- **Palindrome:** Compare characters from the outside toward the middle and stop at the first mismatch.
- **Anagram:** Normalize the strings, then compare sorted values or frequency maps.
- **Sliding window:** Maintain a moving substring and update counts or window state instead of rebuilding every substring.

```js
function isPalindrome(text) {
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    if (text[left] !== text[right]) return false;
    left += 1;
    right -= 1;
  }

  return true;
}
```

## Complexity, advantages, and disadvantages

Strings provide direct indexed access and a simple representation for text. Immutability prevents accidental in-place changes, but building a new string many times can create repeated intermediate values. For substantial output, use an array of characters or parts and call `join('')` once at the end.

Frequency counting with a fixed number of counters is usually `O(1)` extra space. A map or array of length based on the input can require `O(n)` or `O(k)` extra space.

## Interview concepts and quick revision

Common string techniques include traversal, two pointers, frequency maps, sorting, sliding windows, prefix state, and stack-based parsing. Before coding, clarify whether the input is case-sensitive, whether spaces and punctuation count, whether duplicates matter, and whether Unicode details are expected.

Know the difference between:

- A **character**: one text unit as defined by the problem.
- A **substring**: a consecutive range inside a string.
- A **subsequence**: characters kept in order, but not necessarily consecutive.
- A **prefix**: the characters from the start through a position.

## Files in this folder

- `basics.js` introduces string creation, access, and JavaScript string behavior.
- `traversal.js` demonstrates ways to visit characters.
- `string-algorithms.js` demonstrates common string processing patterns.
- `problems/` contains palindrome, reverse-string, character-frequency, and related practice files.
