class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.length += 1;
  }

  prepend(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }

    this.length += 1;
  }

  insertAt(index, value) {
    if (index < 0 || index > this.length) {
      return false;
    }

    if (index === 0) {
      this.prepend(value);
      return true;
    }

    if (index === this.length) {
      this.append(value);
      return true;
    }

    let previous = this.head;

    for (let position = 1; position < index; position += 1) {
      previous = previous.next;
    }

    const newNode = new Node(value);
    newNode.next = previous.next;
    previous.next = newNode;
    this.length += 1;
    return true;
  }

  remove(value) {
    if (this.head === null) {
      return undefined;
    }

    if (this.head.value === value) {
      const removed = this.head;
      this.head = this.head.next;
      this.length -= 1;
      if (this.length === 0) this.tail = null;
      return removed.value;
    }

    let previous = this.head;

    while (previous.next !== null && previous.next.value !== value) {
      previous = previous.next;
    }

    if (previous.next === null) {
      return undefined;
    }

    const removed = previous.next;
    previous.next = removed.next;
    if (removed === this.tail) this.tail = previous;
    this.length -= 1;
    return removed.value;
  }

  find(value) {
    let current = this.head;

    while (current !== null) {
      if (current.value === value) {
        return current;
      }

      current = current.next;
    }

    return null;
  }

  reverse() {
    let previous = null;
    let current = this.head;
    this.tail = this.head;

    while (current !== null) {
      const nextNode = current.next;
      current.next = previous;
      previous = current;
      current = nextNode;
    }

    this.head = previous;
  }

  toArray() {
    const values = [];
    let current = this.head;

    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }

    return values;
  }
}

const list = new SinglyLinkedList();
list.append(10);
list.append(20);
list.append(30);
list.prepend(5);
list.insertAt(2, 15);
list.remove(20);

console.log(list.toArray());
console.log(list.find(20));
console.log(list.find(99));
list.reverse();
console.log('Reversed:', list.toArray());

// append/prepend: O(1); insertAt/remove/find/reverse: O(n) due to traversal.
// Total list space: O(n) for n nodes. reverse uses O(1) extra working space.
