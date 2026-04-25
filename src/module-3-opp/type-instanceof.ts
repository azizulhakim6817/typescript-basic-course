// instanceof কী?
/* instanceof হলো একটি operator যা চেক করে যে কোনো object কোনো নির্দিষ্ট class থেকে তৈরি হয়েছে কিনা। এটি true অথবা false return করে। */

class Animal {
  name: string;
  species: string;

  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  makeSound() {
    console.log(`I am making Sound Animals. ${this.name} and ${this.species}`);
  }
}

// dog--------------
class Dog extends Animal {
  constructor(name: string, species: string) {
    super(name, species);
  }

  makeDog() {
    console.log(`This is ${this.name}`);
  }
}
// cat-------------
class Cat extends Animal {
  constructor(name: string, species: string) {
    super(name, species);
  }

  makeCat() {
    console.log(`This is ${this.name}`);
  }
}

//! instanceof ----------------------------------------------------
/* const getAnimal = (animal: Animal) => {
  if (animal instanceof Dog) {
    animal.makeDog();
  } else if (animal instanceof Cat) {
    animal.makeCat();
  } else {
    animal.makeSound();
  }
}; */

// dot-------------
const isDog = (animal: Animal): animal is Dog => {
  return animal instanceof Dog;
};
// cat-----------------
const isCat = (animal: Animal): animal is Cat => {
  return animal instanceof Cat;
};

const getAnimal = (animal: Animal) => {
  if (isDog(animal)) {
    animal.makeDog();
  } else if (isCat(animal)) {
    animal.makeCat();
  } else {
    animal.makeSound();
  }
};

//* ------------------------Output--------------------------------------
const animal23 = new Animal("Animal", "Animal");
const dog = new Dog("Dog", "Dog");
const cat = new Cat("Cat", "Cat");

//dog.makeDog(); // This is Dog
//cat.makeCat(); // This is Cat

getAnimal(animal23); // I am making Sound Animals. Animal and Animal
getAnimal(dog); // This is Dog
getAnimal(cat); // This is Cat
