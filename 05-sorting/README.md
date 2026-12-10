# Sorting

## What is it?

Sorting rearranges values into an order, usually ascending or descending.

## Why is it important?

Sorted data enables binary search and makes duplicate detection, grouping, and comparison tasks simpler.

## Core concepts

- Compare neighboring or candidate values.
- Swap or shift values into their correct position.
- Distinguish in-place sorting from returning a new array.

## Examples

```js
const values = [3, 1, 2];
// Ascending order: [1, 2, 3]
```

## JavaScript notes

`array.sort()` converts values to strings unless given a comparator: `numbers.sort((a, b) => a - b)`. The implementations here avoid it so the algorithm is visible.

## Time Complexity

Bubble, selection, and insertion sort are O(n²) in their usual worst cases because nested work compares many pairs.

## Space Complexity

These in-place versions use O(1) extra space; they rearrange the input copy rather than creating a second full array.

## Common mistakes

- Calling `sort()` without a numeric comparator.
- Returning an array while unexpectedly mutating the caller's array.
- Using the wrong loop boundary after each pass.

## Important things to remember

Quadratic sorts are valuable for learning but are not the usual choice for large data.

## Practice

Run each sort and trace it on a three-element array before adding problems in `problems/`.

## Overview

Sorting rearranges values according to an order. It makes binary search possible and simplifies grouping, duplicate detection, ranking, and two-pointer techniques. The “best” sort depends on data size, value range, memory limits, and whether equal values must preserve their original order.

## Important terminology

- **Comparison sort:** Learns order by comparing items (`a < b`), such as merge sort and quick sort.
- **Stable:** Equal items remain in original relative order. This matters when sorting records by multiple fields.
- **In-place:** Uses only a small fixed amount of extra working storage, ignoring recursion stack where noted.
- **Divide and conquer:** Split a problem, solve smaller parts, then combine them.
- **Partitioning:** Put values on one side of a pivot/criterion before sorting subranges.

## How the algorithms work

- **Bubble sort:** Repeatedly swap adjacent out-of-order values; the largest unsorted value “bubbles” to the end.
- **Selection sort:** Find the smallest remaining value and place it at the next position.
- **Insertion sort:** Grow a sorted left portion by shifting larger values right and inserting the current value.
- **Merge sort:** Recursively split in half, sort each half, then merge two sorted halves.
- **Quick sort:** Partition around a pivot, then recursively sort both partitions.
- **Heap sort:** Build a max heap, repeatedly move its maximum to the end, and restore the heap.
- **Counting sort:** Count each integer in a known small range; no comparisons are needed.
- **Radix sort:** Stable-sort digits/places from least significant to most significant.
- **Bucket sort:** Distribute suitably uniform values into ranges/buckets, sort each bucket, then join.

## Comparison table

| Algorithm | Best | Average | Worst | Extra space | Stable | In-place | Main use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes | Teaching adjacent swaps |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No | Yes | Few swaps, teaching |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes | Small or nearly sorted data |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | No | Predictable stable sorting |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) avg. stack | Usually no | Yes | Fast practical general sorting |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Yes | Guaranteed bound, low memory |
| Counting | O(n + k) | O(n + k) | O(n + k) | O(n + k) | Yes* | No | Small integer range |
| Radix | O(d(n + k)) | O(d(n + k)) | O(d(n + k)) | O(n + k) | Yes | No | Fixed-width integers/keys |
| Bucket | O(n + k) | O(n + k) | O(n²) | O(n + k) | Depends | Depends | Uniformly distributed values |

`k` is value range/bucket count and `d` is digit count. Counting sort is stable when values are placed from right to left in an output array.

## JavaScript representation

`array.sort()` mutates and compares as strings unless given a comparator. Numeric ascending order requires:

```js
const ordered = [...values].sort((a, b) => a - b);
```

The implementations in this folder expose the algorithm instead of hiding it behind `sort()`. Most return copies so a caller can retain the original input; that deliberate copy changes their extra-space analysis.

## Advantages, disadvantages, and selection

Basic O(n²) sorts are excellent for learning and small inputs but poor for large arbitrary data. Merge sort is stable with guaranteed O(n log n) time but uses an auxiliary array. Quick sort is often fast and memory-friendly but poor pivot choices can reach O(n²). Heap sort guarantees O(n log n) with little extra memory but has less friendly constant factors. Non-comparison sorts can beat O(n log n) only when their input assumptions hold.

## Common mistakes

- Sorting numbers lexicographically by omitting `(a, b) => a - b`.
- Calling a sort “in-place” after creating a full copy.
- Forgetting stability when sorting records by multiple fields.
- Using counting/radix sort when values include a huge range or unsupported negatives.
- Using a fixed quick-sort pivot on already ordered data without considering the worst case.

## Related algorithms and quick revision

Merge/quick sort use recursion and divide-and-conquer. Heaps lead to priority queues. Sorting enables binary search and two-pointer problems. Use a basic sort to learn mechanics, merge sort for stable predictable behavior, quick sort for practical in-memory comparison sorting, and non-comparison sorts only when their range/distribution assumptions are true.

## Files in this folder

The base sorts are `bubble-sort.js`, `selection-sort.js`, and `insertion-sort.js`. Efficient and non-comparison implementations are in the additional files; solved uses of sorting are in `problems/`.
