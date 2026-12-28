// # Find the Middle Node
//
// ## Problem
// Return the middle node; for even length, return the second middle node.
// Example: 1 -> 2 -> 3 -> 4 -> 5 returns node 3.
//
// ## Try It Yourself
function middleNodeTryItYourself(head) {
  // TODO: Move one pointer twice as fast as the other.
}

// ## Reference Solution
function middleNode(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}

// ## Explanation
// When fast has covered twice the distance, slow is halfway through the list.
// Time: O(n); space: O(1). Edge cases: null returns null; one node returns itself.
// Alternative: count nodes, then traverse again, but that needs two passes.

const list = { value: 1, next: { value: 2, next: { value: 3, next: { value: 4, next: { value: 5, next: null } } } } };
console.log(middleNode(list)); // node with value 3
