// # Reverse a Singly Linked List
//
// ## Problem
// Reverse a list in place. Example: 10 -> 20 -> 30 -> null becomes 30 -> 20 -> 10 -> null.
//
// ## Try It Yourself
function reverseListTryItYourself(head) {
  // TODO: Save next before overwriting current.next.
}

// ## Reference Solution
function reverseList(head) {
  let previous = null;
  let current = head;

  while (current !== null) {
    const nextNode = current.next;
    current.next = previous;
    previous = current;
    current = nextNode;
  }

  return previous;
}

// ## Explanation
// At every step, `previous` is the reversed prefix and `current` begins the
// unprocessed suffix. Time: O(n); extra space: O(1). Empty/single-node lists work.
// Common mistake: overwrite current.next without first saving it.

const head = { value: 10, next: { value: 20, next: { value: 30, next: null } } };
console.log(reverseList(head));
