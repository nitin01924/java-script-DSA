# Stack

## What is it?

A stack is a last-in, first-out (LIFO) collection: the most recently added item is removed first.

## Why is it important?

Stacks model browser history, undo operations, function calls, and bracket matching.

## Core concepts

- `push` adds to the top.
- `pop` removes the top.
- `peek` views the top without removing it.

## Examples

```js
// Push A, then B; popping returns B first.
```

## JavaScript notes

An array's `push` and `pop` are a simple stack implementation because both operate at the end.

## Time Complexity

Push, pop, and peek are O(1) because they only use the array end.

## Space Complexity

The stack stores its items, so total space is O(n).

## Common mistakes

- Using `shift` for a stack, which may be O(n).
- Popping from an empty stack without deciding what it should return.

## Important things to remember

LIFO means the newest item leaves first.

## Practice

Run `stack.js`, then add bracket-matching and undo-history exercises in `problems/`.

## Overview

A stack is a restricted collection with **last in, first out (LIFO)** behavior. Think of plates: the latest plate placed on top is the first one removed.

## How it works and terminology

`push` adds at the **top**, `pop` removes and returns the top, and `peek` reads the top without removal. Removing from an empty stack is **underflow**. Fixed-capacity implementations can overflow; JavaScript arrays grow dynamically, but a real system may still impose memory limits.

```text
top -> [save document]
       [type text]
       [open file]
```

## Core operations and representation

An array stack uses `push` and `pop` at the end, both O(1) amortized/O(1). A linked-list stack uses the list head as top, so prepend/remove-head are O(1). Do not use `shift()` for a stack: it may reindex every array item.

## Applications

- The runtime call stack tracks active function calls.
- Parentheses matching pushes opening symbols and pops matching closers.
- Undo/redo stores prior actions; redo is often a second stack.
- Expression conversion/evaluation and depth-first traversal use stacks.

## Complexity

Push, pop, peek, and empty checks are O(1). A stack storing `n` items uses O(n) total space. Searching a stack is O(n) and usually signals that a different structure may fit better.

## Advantages and disadvantages

Stacks make last-action-first reversal natural and operations simple. They cannot directly access an arbitrary older item without removing newer items, which is exactly the constraint that gives them their clarity.

## Common mistakes and interview concepts

Check empty state before assuming a top value exists; `undefined` can also be a stored JavaScript value, so a production API may need an explicit result/exception policy. Know valid parentheses, min stack, next greater element, expression evaluation, and iterative DFS. Use a stack for nested/reversible LIFO work, not for FIFO scheduling.

## Quick revision and files

LIFO = newest leaves first. `stack.js` shows array and linked-list implementations; `problems/` contains parentheses matching and undo examples.
