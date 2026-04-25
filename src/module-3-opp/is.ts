/* is কী?
is হলো TypeScript এর Type Predicate — এটি কোনো custom function কে Type Guard বানাতে ব্যবহার হয়। এটি TypeScript কে বলে দেয় — "এই function যদি true return করে, তাহলে এই variable এর type এটি।" */

/* 
instanceof → "এটা কি Dog class থেকে জন্মেছে?" 🏠
in → "এর কাছে কি breed আছে?" 🔍
is → "আমি নিজে যাচাই করে বলছি — এটা Dog!" 🧠 
*/

{
  function functionName(param: any): param is any {
    return true || false;
  }

  //--------------------------------------------
  type Dog = {
    name: string;
    makeDog: () => void;
  };

  type Cat = {
    name: string;
    makeCat: () => void;
  };

  // ✅ is দিয়ে Type Guard বানানো
  function isDog(animal: Dog | Cat): animal is Dog {
    return (animal as Dog).makeDog !== undefined;
  }

  function isCat(animal: Dog | Cat): animal is Cat {
    return (animal as Cat).makeCat !== undefined;
  }

  // ✅ ব্যবহার
  function describeAnimal(animal: Dog | Cat) {
    if (isDog(animal)) {
      // TypeScript জানে এটা Dog ✅
      animal.makeDog();
    } else if (isCat(animal)) {
      // TypeScript জানে এটা Cat ✅
      animal.makeCat();
    }
  }

  const dog: Dog = {
    name: "রেক্স",
    makeDog() {
      console.log(`আমি কুকুর, নাম: ${this.name}`);
    },
  };

  const cat: Cat = {
    name: "মিষ্টি",
    makeCat() {
      console.log(`আমি বিড়াল, নাম: ${this.name}`);
    },
  };

  describeAnimal(dog); // আমি কুকুর, নাম: রেক্স
  describeAnimal(cat); // আমি বিড়াল, নাম: মিষ্টি
}
