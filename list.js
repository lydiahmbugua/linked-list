class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
    this.size++;
  }

  prepend(value) {
    const newNode = new Node(value);
    newNode.nextNode = this.head;
    this.head = newNode;
    this.size++;
  }
  getSize() {
    return this.size;
  }
  getHead() {
    return this.head.value;
  }
  tail() {
    if (!this.head) {
      return;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      return current.value;
    }
  }
  at(index) {
    let counter = 0;
    let current = this.head;
    while (current) {
      if (counter == index) {
        return current.value;
      } else {
        counter++;
      }
      current = current.nextNode;
    }
  }
  pop() {
    if (!this.head) {
      return undefined;
    } else {
      let toRemove = this.head;
      this.head = this.head.nextNode;
      this.size--;
      return toRemove.value;
    }
  }
  contains(value) {
    let current = this.head;
    while (current) {
      if (current.value == value) {
        return true;
      } else {
        current = current.nextNode;
      }
    }
    return false;
  }
  findIndex(value) {
    let current = this.head;
    let counter = 0;
    while (current) {
      if (current.value == value) {
        return counter;
      } else {
        current = current.nextNode;
        counter++;
      }
    }
    return -1;
  }
  toString() {
    let current = this.head;
    let string = "";
    while (current.nextNode) {
      string += "(" + current.value + ") -> ";
      current = current.nextNode;
    }

    string += "(" + current.value + ") ";

    return string;
  }
  insertAt(index, ...values) {
    if (index < 0 || index > this.size) {
      throw new Error("Out of Range");
    }
    let current = this.head;
    let counter = 0;
    values.forEach((value) => {
      const newNode = new Node(value);
      while (current) {
        if (counter == index) {
          newNode.nextNode = current.nextNode;
          current.nextNode = newNode;
          index++;
          this.size++;
          current = current.nextNode;
          break;
        } else {
          current = current.nextNode;
          counter++;
        }
      }
    });
  }
  removeAt(index) {
    if (index < 0 || index > this.size) {
      throw new Error("Out of Range");
    }
    let counter = 0;
    let current = this.head;
    let prev = null;
    while (current) {
      if (index == 0) {
        this.head = this.head.nextNode;
        break;
      }
      if (counter == index) {
        prev.nextNode = current.nextNode;
        this.size--;
        break;
      } else {
        prev = current;
        current = current.nextNode;

        counter++;
      }
    }
  }
}
class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}
export default LinkedList;
