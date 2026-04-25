{
  //! pholymorephism--------------------------------
  /* 
🔹 এখানে কী হচ্ছে?
Person class → default behavior (8 hours sleep)
Student → getSleep() override করেছে → 7 hours
Developer → getSleep() override করেছে → 6 hours
👉 মানে, same method name, কিন্তু different behavior 
*/

  class Person {
    getSleep() {
      console.log(`I am sleeping for 8 hours per day`);
    }
  }
  class Student extends Person {
    getSleep() {
      console.log(`I am sleeping for 7 hours per day`);
    }
  }
  class Developer extends Person {
    getSleep() {
      console.log(`I am sleeping for 6 hours per day`);
    }
  }

  //* fun-----------------------------------------
  const getSleepingHours = (param: Person) => {
    param.getSleep();
  };

  // normalPerson-----------------------------
  const normalPerson = new Person();
  getSleepingHours(normalPerson);
  // students-----------------------------
  const studentPersont = new Student();
  getSleepingHours(studentPersont);
  // normalPerson-----------------------------
  const developerPerson = new Developer();
  getSleepingHours(developerPerson);

  //! -----------------------------------------------
  class Shape {
    getArea(): number {
      return 0;
    }
  }
  // Circle-------------------------
  class Circle extends Shape {
    redius: number;
    constructor(redius: number) {
      super();
      this.redius = redius;
    }
    getArea(): number {
      return Math.PI * this.redius * this.redius;
    }
  }
  // Ragdengle-------------------------
  class Reactangle extends Shape {
    width: number;
    height: number;
    constructor(width: number, height: number) {
      super();
      this.width = width;
      this.height = height;
    }
    getArea(): number {
      return this.width * this.height;
    }
  }
//---output------
  const getShapArea = (param: Shape) => {
    console.log(param.getArea());
  };

  const shap1 = new Shape();
  getShapArea(shap1);

  const shap2 = new Circle(10);
  getShapArea(shap2);

  const shap3 = new Reactangle(10, 20);
  getShapArea(shap2);
  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only polymorephism.ts
}
