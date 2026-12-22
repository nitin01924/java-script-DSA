class CircularNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const node = new CircularNode(value);

    if (this.head === null) {
      this.head = node;
      this.tail = node;
      node.next = node;
    } else {
      node.next = this.head;
      this.tail.next = node;
      this.tail = node;
    }

    this.length += 1;
  }

  toArray() {
    const values = [];
    let current = this.head;

    for (let count = 0; count < this.length; count += 1) {
      values.push(current.value);
      current = current.next;
    }

    return values;
  }
}

const playlist = new CircularLinkedList();
playlist.append('track A');
playlist.append('track B');
playlist.append('track C');
console.log(playlist.toArray());

// Traversal must use length (or detect head) because tail.next is never null.
// append is O(1) with tail; toArray is O(n).
