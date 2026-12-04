
class Animal {
    name: string;
    species: string;
    sound: string;

    constructor(name: string, species: string, sound: string) {
        this.name = name;
        this.species = species;
        this.sound = sound;
    }
    makeSound():void {
        console.log(`${this.name} the ${this.species} says: ${this.sound}`);
    }

    eat(food: string):void {
        console.log(`${this.name} the ${this.species} is eating ${food}`);
    }

}


const lion=  new Animal("Leo", "Lion", "Roar");
lion.makeSound();
lion.eat("meat");

const cat = new Animal("Whiskers", "Cat", "Meow");
cat.makeSound();
cat.eat("fish");