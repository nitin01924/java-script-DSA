class DoublyNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.previous = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const node = new DoublyNode(value);

    if (this.tail === null) {
      this.head = node;
      this.tail = node;
    } else {
      node.previous = this.tail;
      this.tail.next = node;
      this.tail = node;
    }

    this.length += 1;
  }

  valuesBackward() {
    const values = [];
    let current = this.tail;

    while (current !== null) {
      values.push(current.value);
      current = current.previous;
    }

    return values;
  }
}

const list = new DoublyLinkedList();
list.append('first');
list.append('second');
list.append('third');
console.log(list.valuesBackward()); // ['third', 'second', 'first']

// append is O(1) with tail; backward traversal is O(n). Each node stores two links.
