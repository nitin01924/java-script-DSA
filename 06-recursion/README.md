# Recursion

## What is it?

Recursion solves a problem by calling the same function on a smaller version of that problem.

## Why is it important?

It is a natural fit for nested structures, trees, divide-and-conquer algorithms, and some dynamic-programming problems.

## Core concepts

- A base case stops the calls.
- A recursive case makes measurable progress toward the base case.
- Each active call has a stack frame.

## Examples

```js
function countDown(number) {
  if (number === 0) return;
  countDown(number - 1);
}
```

## JavaScript notes

JavaScript has a limited call stack. Very deep recursion can throw a stack overflow; an iterative loop is sometimes safer.

## Time Complexity

Complexity depends on the recurrence. Factorial makes n calls: O(n). Naive Fibonacci repeats work and grows exponentially.

## Space Complexity

The call stack grows with recursion depth. A chain of n calls uses O(n) stack space.

## Common mistakes

- Missing a base case.
- Making no progress toward the base case.
- Forgetting to return the recursive result.

## Important things to remember

Before coding, state the base case and exactly how the input gets smaller.

## Practice

Trace `factorial.js` manually, compare it with `fibonacci.js`, then add exercises in `problems/`.

## Overview

Recursion is a function solving a problem by calling itself on a smaller instance. It is not automatically better than a loop; it is valuable when the problem itself naturally branches or contains smaller copies of itself, such as trees and divide-and-conquer sorts.

## How it works

Every recursive function needs two parts:

1. A **base case** that returns without another recursive call.
2. A **recursive case** that makes measurable progress toward that base case.

For `factorial(4)`, execution is `4 * factorial(3)`, then `3 * factorial(2)`, then `2 * factorial(1)`. The base case returns `1`; pending calls then resolve outward: `2`, `6`, `24`.

```text
factorial(3)
  -> 3 * factorial(2)
       -> 2 * factorial(1)
            -> 1
       <- 2
  <- 6
```

## Important terminology

- **Call stack:** Runtime structure that tracks active function calls.
- **Stack frame:** One call's parameters, local variables, and return location.
- **Recurrence:** A rule expressing an answer in terms of smaller answers.
- **Infinite recursion:** Calls never reach a base case, eventually overflowing the call stack.

## Core operations and examples

Factorial and a recursive array sum reduce the input by one each call. Naive Fibonacci branches into two calls and repeats the same work; it is a deliberate motivation for dynamic programming. Countdown demonstrates a simple side-effect recursion. Files in this folder cover each of these shapes.

## Recursion vs. iteration

Iteration often uses O(1) extra space for linear work and avoids call-stack limits. Recursion can make tree traversal, divide-and-conquer, and backtracking much clearer. Prefer iteration for a straightforward linear scan with very deep input; prefer recursion when the recursive structure makes the reasoning simpler and depth is safe.

## Complexity

A single chain of `n` recursive calls is usually O(n) time and O(n) stack space. Divide-and-conquer complexity depends on both subproblem count and work per level: merge sort is O(n log n). Naive Fibonacci is approximately O(2ⁿ) time because the recursion tree recomputes overlapping results.

## Advantages and disadvantages

Recursion mirrors hierarchical structures and can reduce complex state handling. Its disadvantages are call-stack overhead, stack overflows for deep input, and a tendency to hide repeated work. JavaScript does not reliably optimize tail calls in common runtimes, so do not assume tail recursion removes stack usage.

## Common mistakes

- No base case, or a base case that never matches.
- Calling with an unchanged input.
- Forgetting `return` before the recursive call/result.
- Assuming two recursive calls are “just a little more work.”
- Mutating shared input in a way that breaks a later call.

## Interview concepts and related algorithms

Be able to state the base case, smaller subproblem, and what each call returns. Recursion supports tree traversals, merge/quick sort, backtracking, divide and conquer, and top-down dynamic programming. Draw the call tree for a small input before trusting a recurrence.

## Quick revision and files

Use recursion when progress and stopping are explicit. `basics.js`, `factorial.js`, `fibonacci.js`, `sum.js`, and `array-recursion.js` provide reference examples; solved exercises are in `problems/`.
