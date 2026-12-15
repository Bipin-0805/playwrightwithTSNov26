/*
OOP-: Object oriented programming.
Originally js is prototype based programming.
But after ES6 we can use class based programming.
class: is a blueprint for creating objects with properties and methods.
object: is an instance of a class. it is a collection of properties and methods.
constructor: is a special method that is called when an object is created. it is used to initialize the properties of the object.
this: refers to the current object. it is used to access the properties and methods of the object.
fundamental pillars of OOP: 1. Encapsulation 2. Inheritance 3. Polymorphism 4. Abstraction

*/

// inheritance, a class can inherit properties and methods from another class. 
//the class that inherits is called the subclass or derived class, 
// and the class that is inherited from is called the superclass or base class. It is also known as "is-a" relationship. for example, a Dog is an Animal, so Dog class can inherit from Animal class.
// super: keyword is used to call the constructor of the superclass. 
// 
class Vehicle{
    noOfGears;
    noOfCylinder;
    constructor(brand, model, year, fuelType){
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.fuelType = fuelType;
    }

    startEngine(){
        console.log(`The ${this.brand} ${this.model} engine has started. and runs on ${this.fuelType}`);
    }

    stopEngine(){
        console.log(`The ${this.brand} ${this.model} engine has stopped.`);
    }

}
//super(Base,parent) class-Vehicle and subclass(Derived,child)-Toyota
// 
class Toyota extends Vehicle{
    constructor(model,year, fuelType,  color){
        super("Toyota", model, year, fuelType);
        this.color = color;
        
    }

    carInfo(){
        console.log(`The ${this.color} ${this.brand} ${this.model} is a ${this.year} model and runs on ${this.fuelType} and Car Color is ${this.color}.`);
    }
    
}


const myCar = new Toyota("Camry", 2022, "Petrol", "Red");
myCar.startEngine();
myCar.noOfCylinder=4;
myCar.noOfGears=-2
myCar.stopEngine()
myCar.carInfo()

const myVehicle = new Vehicle("Honda", "Civic", 2021, "Diesel");
myVehicle.carInfo()
// can private property participate in inheritance


class Notification{
    emailNotification(){
        console.log("Send Email Notification")
    }

     pushMessageNotification(){
        console.log("Send Push Message Notification")
    }

    whatsappNotification(){
        console.log("Send Whats app notification")
    }
}

class HDFC extends Notification{
     emailNotification(){
        console.log("HDFC EMail")
     }

     whatsappNotification(){
        console.log("HDFC WHatsAPP")
     }
}

class localBanK extends Notification{
    emailNotification(){
        console.log("localBank Email")
    }
}

