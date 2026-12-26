// # Detect a Cycle in a Linked List
//
// ## Problem
// Return true when following next references eventually loops back to a node.
//
// ## Try It Yourself
function hasCycleTryItYourself(head) {
  // TODO: Move fast two links and slow one link at a time.
}

// ## Reference Solution
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }

  return false;
}

// ## Explanation
// In a cycle, the faster pointer eventually catches the slower pointer. Without
// a cycle, fast reaches null. Time: O(n); extra space: O(1). A Set alternative
// is simpler but uses O(n) memory.

const first = { value: 1, next: null };
const second = { value: 2, next: null };
const third = { value: 3, next: null };
first.next = second;
second.next = third;
third.next = second;
console.log(hasCycle(first)); // true
