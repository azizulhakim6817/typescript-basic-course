{
  //! inheritance----------------------------
  class Persons {
    name: string;
    age: number;
    address: string;

    constructor(name: string, age: number, address: string) {
      this.name = name;
      this.age = age;
      this.address = address;
    }
    getSleep() {
      return `My name : ${this.name}, Age : ${this.age}, Address : ${this.address}`;
    }
  }

  //* student------------------------------------
  class Student extends Persons {
    constructor(name: string, age: number, address: string) {
      super(name, age, address);
    }
    getStudent() {
      return `My name : ${this.name}, Age : ${this.age}, Address : ${this.address}`;
    }
  }

  //* Teacher-------------------------------------------
  class Teacher extends Persons {
    designation: string;
    constructor(
      name: string,
      age: number,
      address: string,
      designation: string,
    ) {
      super(name, age, address);
      this.designation = designation;
    }
    getTeacher(): string {
      return ` ${this.name}, Age: ${this.age}, Address: ${this.address}, ${this.designation}`;
    }
  }

  const student1 = new Student("Aziz", 30, "B-baria");
  //console.log(student1); //{ name: 'Aziz', age: 30, address: 'B-baria' }
  console.log(student1.getSleep());

  const teacher = new Teacher("Morir sir", 30, "B-baria", "Professional");
  console.log(teacher.getTeacher());

  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only inheritance.ts
}
