{
  //! class----------------------------------------------
  class Animal {
    name: string;
    species: string;
    sound: string;

    constructor(name: string, species: string, sound: string) {
      this.name = name;
      this.species = species;
      this.sound = sound;
    }

    makeSound() {
      return `The ${this.name} says ${this.sound}`;
    }
  }

  const dog = new Animal("Gernam Shepard Bhai", "Dog", "Ghew Ghew");
  //console.log(dog.makeSound());
  const cat = new Animal("Rashian Shepard Bhai", "Cat", "Meaw Meaw");
  //console.log(cat.makeSound());

  //! public key word add -----------------------
  class Dragon {
    constructor(
      public name: string,
      public species: string,
      public sound: string,
    ) {}

    makeVoice() {
      return `${this.name} ${this.species} ${this.sound}`;
    }
  }

  const cow = new Dragon("Gernam", "Cow is", "Hamba Hamba");
  console.log(cow.makeVoice());
  const horse = new Dragon("The Horse", "is", "fist runing.");
  console.log(horse.makeVoice());
  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only class-object.ts
}
