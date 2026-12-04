/*
 # to define the private propeties and methods. they can only be accessed with in the class.
 public properties and functions are without any symbol or keyword.
 they can be accessed from outside or with in the class

 protected: js does not have a native protected modifier. but we can use a convention to indicate that a property or method is intended to be protected by prefixing it with an underscore (_). this is just a naming convention and does not enforce any access restrictions.
  to access the protected propertties we use getter and setter functions.
 */

  class Animals{
    animalname;   // public property
    #animaltype; // private property
    _animalage; // protected property

    constructor(animalname, animaltype, animalage){
        this.animalname = animalname;
        this.#animaltype = animaltype;
        this._animalage = animalage;
    }

    sound(){
        console.log(`${this.animalname} makes a sound.`);
    }
    displayAnimalAge(){
        console.log(`The age of ${this.animalname} is ${this._animalage}.`);
    }
  }

   Animal1 = new Animals("Bruno","Dog",5);
   Animal1.sound(); // Output: Dog makes a sound.
  console.log( Animal1.animalname); // Output: Dog
 // console.log(Animal1.#animaltype); // Error: Private field '#animaltype' must be declared in an enclosing class
  console.log(Animal1._animalage); // Output: 5