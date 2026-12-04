// class based object-oriented programming in JavaScript 
class Person {
     username;
     age;
}

const person1 = new Person();
person1.username = "John Doe";
person1.age = 30;

console.log(person1.username); // Output: John Doe
console.log(person1.age); // Output: 30

const box1 = new Box(10, 5, 8);
console.log(box1.length); // Output: 10
console.log(box1.width); // Output: 5
console.log(box1.height); // Output: 8

class Box{
    constructor(length, width, height){
        this.length = length;
        this.width = width;
        this.height = height;
    }   
}




// Prototype-based object-oriented programming in JavaScript

const person2 = new PersonProto("Jane Smith", 25);
console.log(person2.username);

function PersonProto(username, age) {
    this.username = username;
    this.age = age;
}

