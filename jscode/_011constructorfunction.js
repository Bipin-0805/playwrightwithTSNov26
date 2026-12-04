/*
 * Constructor Function: this is used to create multiple objects of the same type. 
It is a special type of function that is used to initialize objects. 
The constructor function is called with the 'new' keyword, 
which creates a new instance of the object and sets the 'this' keyword to refer to that new instance.
*/

function Employee(name,age, designation, currentProject){
    this.name = name;
    this.age = age;
    this.designation = designation;
    this.currentProject = currentProject;

}

emp1 = new Employee("John Doe", 30, "Software Engineer", "Project A");
console.log(emp1.name); // Output: John Doe
console.log(emp1.age); // Output: 30
console.log(emp1.designation);
console.log(emp1.currentProject);

emp2 = new Employee("Jane Smith", 25, "Product Manager", "Project B");
console.log(emp2.name); // Output: Jane Smith
console.log(emp2.age); // Output: 25
console.log(emp2.designation);
console.log(emp2.currentProject);

console.log(emp1 instanceof Employee); // Output: true
console.log(emp2 instanceof Employee); // Output: true

console.log(typeof emp1); // Output: object


