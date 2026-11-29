# Strings

## What is it?

A string is an ordered sequence of characters used for text such as names, words, and identifiers.

## Why is it important?

Many DSA problems ask you to scan, compare, transform, or count characters.

## Core concepts

- Indexing and traversal.
- String length, character comparison, and building a result.
- The difference between a string and an array of characters.

## Examples

```js
const word = 'code';
console.log(word[0]); // 'c'
```

## JavaScript notes

Strings are immutable: `word[0] = 'C'` does not change it. Use `toLowerCase()`, `slice()`, or an array/result string to build a new value.

## Time Complexity

Scanning every character is O(n). Direct character access by index is O(1).

## Space Complexity

A counter is O(1); building a reversed or transformed string is usually O(n).

## Common mistakes

- Trying to mutate a character in place.
- Ignoring case, whitespace, or punctuation when a problem requires normalization.
- Treating Unicode characters as always one UTF-16 code unit.

## Important things to remember

Decide exactly which characters count before writing the loop.

## Practice

Run `basics.js` and `traversal.js`, then add your own problem starters in `problems/`.

## Overview

Strings are ordered text values. DSA string problems are often array-style traversal problems with an extra rule: JavaScript strings are immutable, so a character cannot be overwritten in place.

## How it works and terminology

`const word = 'code'` has indexes `0` through `3`. `word[0]` is `'c'`, `word.length` is `4`, and `word.slice(1, 3)` is `'od'` (start inclusive, end exclusive). A substring is a consecutive part of a string; a palindrome reads the same forward and backward after any required normalization.

## Core operations

```js
const label = 'Level';
console.log(label[0]);           // 'L'
console.log(label.slice(1, 4));  // 'eve'
console.log(label.toLowerCase());
console.log(label === 'Level');  // strict comparison
```

Traverse with `for...of` when reading characters. Build a result with an array plus `join('')`, or concatenate for small examples. Normalize case/spacing deliberately: a problem may consider `'Level'` and `'level'` equal, but JavaScript does not unless you transform them first.

## JavaScript representation

String methods such as `toLowerCase`, `slice`, `trim`, `replace`, and `split` return new strings/arrays rather than changing the original. `text.split('')` is fine for simple ASCII-oriented exercises; `for...of` handles many Unicode code points more naturally than index access, though full user-perceived character handling can be more complex.

## Examples and useful patterns

- **Frequency counting:** Use a `Map` or plain object to count characters in O(n) time.
- **Reversing:** Read characters from right to left, or use two pointers on `Array.from(text)`.
- **Palindrome:** Compare left/right characters and move inward; stop at the first mismatch.
- **Anagram:** Normalize strings, then compare frequency counts rather than repeatedly searching.

## Complexity

Index access is O(1); traversal, reversing, and frequency counting are O(n). A two-pointer palindrome check is O(n) time and O(1) extra space if it compares the original string directly. Creating a normalized or reversed value normally costs O(n) extra space.

## Advantages and disadvantages

Strings make text operations concise and have direct indexing. Immutability prevents accidental changes but means repeated concatenation in a large loop can create many intermediate values. Use an array/result buffer when building substantial output.

## Common mistakes

- Trying `text[0] = 'T'`; it does not mutate the string.
- Ignoring case, whitespace, punctuation, or Unicode rules that the problem specifies.
- Confusing `slice(start, end)` with a length-based API.
- Counting a character with repeated `includes` calls instead of one pass when performance matters.

## Interview concepts and quick revision

Know when to use two pointers, a frequency map, a sliding window, or a normalized copy. Strings are appropriate for text; convert to an array only when an algorithm needs mutable positions. Start by defining exactly what counts as a character and what equality means.

## Files in this folder

`basics.js` and `traversal.js` introduce representation and traversal. Solved reverse, palindrome, and frequency problems are in `problems/`.
