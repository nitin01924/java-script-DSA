# Linked Lists

## What is it?

A linked list stores values in nodes. Each node points to the next node instead of occupying adjacent array indexes.

## Why is it important?

It teaches reference manipulation and the trade-off between fast end insertion and slow indexed access.

## Core concepts

- A node has a value and a `next` reference.
- `head` is the first node; `tail` is the last node.
- Traversal follows references until `null`.

## Examples

```js
const node = { value: 10, next: null };
```

## JavaScript notes

Objects make clear nodes. This implementation uses a class because it represents a reusable data structure, not because classes are required everywhere.

## Time Complexity

Access by position is O(n). Adding to a tracked tail is O(1). Searching is O(n).

## Space Complexity

The list stores one node per value, so it uses O(n) total space. A traversal uses O(1) extra space.

## Common mistakes

- Losing a `next` reference while changing links.
- Forgetting empty-list cases.
- Not updating `tail` after removing the final node.

## Important things to remember

Draw the nodes and arrows before changing references.

## Practice

Run `singly-linked-list.js`, then implement insert, remove, and reverse exercises in `problems/`.

## Overview

A linked list is a sequence of nodes connected by references rather than neighboring array indexes. It is useful for understanding pointer-like reference changes and the trade-off between fast access and flexible insertion.

## How it works

```text
head                                      tail
  |                                         |
  v                                         v
[10 | next] -> [20 | next] -> [30 | null]
```

Each **node** contains a value and link(s). `head` is the first node; `tail` is the final node; `next` points forward. To reach index 2, the program follows two links from `head`, so arbitrary indexed access is not O(1).

## Variants and terminology

| Variant | Links | Main idea |
| --- | --- | --- |
| Singly linked list | `next` | Small/simple; forward traversal only |
| Doubly linked list | `next`, `previous` | Can move both directions; each node costs an extra reference |
| Circular linked list | Last `next` points to head | Useful for round-robin behavior; traversal needs an explicit stop rule |

## Core operations

For a singly linked list with a tracked tail: prepend is O(1), append is O(1), search/traverse is O(n), and inserting/removing after a known previous node is O(1). Finding an arbitrary position first costs O(n). Reversing rewires each node's `next` link while preserving the next node before overwriting its link.

## JavaScript representation

Nodes are plain objects or class instances. References are object references, so changing `current.next` changes the linked structure. Before changing a link, save the node that must be visited later:

```js
const nextNode = current.next;
current.next = previous;
previous = current;
current = nextNode;
```

## Arrays vs. linked lists

| Need | Array | Linked list |
| --- | --- | --- |
| Read known index | O(1) | O(n) |
| Add/remove at end | O(1) amortized | O(1) with tail |
| Add/remove at front | O(n) | O(1) |
| Memory locality | Usually good | Nodes may be scattered |
| Extra per-item memory | Low | Link references required |

## Advantages, disadvantages, and mistakes

Lists efficiently change links once the location is known, but add allocation/reference overhead and poor indexed access. Common errors are losing `next` before changing it, failing to update `head`/`tail` for empty or one-node lists, and looping forever in a circular/cyclic list.

## Interview concepts and quick revision

Know reverse list, middle node (fast/slow pointers), cycle detection (Floyd's tortoise and hare), duplicate removal in a sorted list, and merge lists. Draw arrows before changing pointers. Use a linked list for frequent local link changes; avoid it when random indexed access dominates.

## Files in this folder

`singly-linked-list.js` implements creation, traversal, insertion, deletion, search, and reversal. The doubly/circular examples illustrate variants; solved core problems are in `problems/`.
