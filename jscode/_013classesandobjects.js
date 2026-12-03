/*
classes are the blueprint of the objects.
Properties and methods are defined in the class and can be accessed
 by creating an object of the class.(object are the realworld entity)
*/
class Car{
    // variables defined in the class are called properties
    speed;

    constructor(brand, model, year){
      this.brand = brand;
      this.model = model;
      this.year = year;
    }
  
    accelerate(increment){
      this.speed += increment;
      console.log(`The ${this.brand} ${this.model} is accelerating. Current speed: ${this.speed} km/h`);
    }

    brake(decrement){
      this.speed -= decrement;
      console.log(`The ${this.brand} ${this.model} is braking. Current speed: ${this.speed} km/h`);
    }
}

const myCar = new Car("Toyota", "Camry", 2022);
myCar.speed = 0; // Initial speed
myCar.accelerate(45); // Output: The Toyota Camry is accelerating. Current speed: 45 km/h
myCar.brake(20); // Output: The Toyota Camry is braking. Current speed: 25 km/h

const anotherCar = new Car("Honda", "Civic", 2021);
anotherCar.speed = 0; // Initial speed
anotherCar.accelerate(60);  
anotherCar.brake(30);