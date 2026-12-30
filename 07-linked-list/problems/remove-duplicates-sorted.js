// # Remove Duplicates from a Sorted Linked List
//
// ## Problem
// Given a sorted list, remove repeated values in place. Example: 1 -> 1 -> 2 -> 3 -> 3 becomes 1 -> 2 -> 3.
//
// ## Try It Yourself
function removeDuplicatesTryItYourself(head) {
  // TODO: Compare a node with its next node and skip duplicate links.
}

// ## Reference Solution
function removeDuplicates(head) {
  let current = head;

  while (current !== null && current.next !== null) {
    if (current.value === current.next.value) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return head;
}

// ## Explanation
// Sorting places duplicates beside each other. Keep `current` on the same node
// after removing a duplicate in case several repeats follow. Time: O(n); space: O(1).
// This approach does not remove all duplicates from an unsorted list.

const list = { value: 1, next: { value: 1, next: { value: 2, next: { value: 3, next: { value: 3, next: null } } } } };
console.log(removeDuplicates(list));
