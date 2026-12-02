# Searching

## What is it?

Searching means finding whether a target value exists and, often, returning its position.

## Why is it important?

It teaches how input structure changes the best algorithm: unsorted data usually needs linear search, while sorted data can use binary search.

## Core concepts

- Linear search checks one item at a time.
- Binary search repeatedly eliminates half of a sorted range.
- Define what to return when the target is missing.

## Examples

```js
// In [2, 4, 6, 8], binary search can discard half the range after each comparison.
```

## JavaScript notes

Use `Math.floor((left + right) / 2)` for a middle index. `indexOf` is useful in everyday code, but implementing search teaches the idea.

## Time Complexity

Linear search is O(n) because it may inspect every value. Binary search is O(log n) because the remaining range halves each step.

## Space Complexity

The iterative versions here use O(1) extra space: only a few indexes are stored.

## Common mistakes

- Using binary search on unsorted data.
- Updating the wrong boundary and causing an infinite loop.
- Forgetting to check equality before discarding a half.

## Important things to remember

Binary search is an algorithm for sorted, indexable data—not a shortcut for every lookup.

## Practice

Compare `linear-search.js` and `binary-search.js`; add attempts in `problems/`.

## Overview

Searching answers “where is this target?” or “does it exist?” The right method depends on what the input guarantees. Linear search needs no ordering. Binary search gains speed by requiring a sorted, indexable range.

## How it works

### Linear search

Inspect items from left to right until a match is found or the collection ends. On `[14, 6, 29, 8]`, searching for `29` checks `14`, then `6`, then returns index `2`. It works on arrays, linked lists, and unsorted data.

### Binary search

Binary search maintains an inclusive candidate range, `low` through `high`, in a **sorted** array. It examines `mid = Math.floor((low + high) / 2)`. If the middle value is too small, the target cannot be at `mid` or left of it, so set `low = mid + 1`; if too large, set `high = mid - 1`. Each comparison removes about half the remaining possibilities.

For `[3, 8, 12, 17, 24, 31, 45, 52, 67]` and target `45`:

```text
low=0, high=8, mid=4 -> 24 is too small: search 5..8
low=5, high=8, mid=6 -> 45 matches: return 6
```

## Important terminology

| Term | Meaning |
| --- | --- |
| Target | The value being sought |
| `low` / `high` | Inclusive boundaries of the remaining binary-search range |
| `mid` | The candidate middle index |
| Lower bound | First index whose value is not less than target (`>= target`) |
| Upper bound | First index whose value is greater than target (`> target`) |

## Core operations and preconditions

Binary search requires data sorted in the same order used by comparisons. Sorting just to perform one search costs O(n log n), so it is usually not worthwhile for a one-off lookup in unsorted data. It becomes valuable for repeatedly searched sorted data. The iterative form uses O(1) extra space; the recursive form is elegant but adds O(log n) call-stack space.

## Complexity

| Algorithm | Best | Average | Worst | Extra space |
| --- | --- | --- | --- | --- |
| Linear search | O(1), target first | O(n) | O(n), target absent/last | O(1) |
| Iterative binary search | O(1), middle matches | O(log n) | O(log n) | O(1) |
| Recursive binary search | O(1) | O(log n) | O(log n) | O(log n) stack |

Linear search is O(n) because it may inspect every item. Binary search is O(log n) because the candidate range halves each iteration.

## Advantages and disadvantages

Linear search is simple, works everywhere, and is ideal for small or unsorted collections. Binary search is dramatically faster on large sorted arrays, but it is easy to implement with boundary errors and cannot directly traverse a linked list efficiently.

## Common mistakes

- Applying binary search to an unsorted array.
- Using `low < high` when the chosen invariant requires `low <= high`.
- Updating a boundary to `mid` instead of `mid + 1` / `mid - 1`, causing an infinite loop.
- Returning any duplicate when the problem asks for first or last occurrence.
- Computing a non-integer middle index; use `Math.floor`.

## Variations and interview concepts

First/last occurrence, search-insert position, lower bound, upper bound, rotated-array search, and “answer-space” binary search all reuse the same invariant: state what range can still contain the answer and shrink it safely. For duplicate boundaries, save a matching answer and continue searching left or right.

## When to use it / when not to use it

Use linear search for unsorted or linked data, or a simple one-off scan. Use binary search for sorted random-access data and monotonic yes/no conditions. Do not use binary search when there is no sorted/monotonic property to eliminate half the possibilities.

## Quick revision and files

Ask: “What is guaranteed about the remaining range?” `linear-search.js` and `binary-search.js` show the base implementations; `recursive-binary-search.js` and solved variants in `problems/` cover boundaries and insertion positions.
