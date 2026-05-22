import LinkedList from "./list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");

console.log(list.toString());
console.log(list.getSize());
console.log(list.getHead());
console.log(list.tail());
console.log(list.at(1));
console.log(list.contains("cat"));
console.log(list.contains("fish"));
console.log(list.findIndex("parrot"));
list.pop();
console.log(list.toString());
