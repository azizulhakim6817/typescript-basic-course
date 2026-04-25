{
  //! type Alias---------------------
  type Student = {
    name: string;
    age: number;
    gender: string;
    contact?: string;
    address: string;
  };

  const student1: Student = {
    name: "Ali",
    age: 13,
    gender: "Male",
    contact: "019183244",
    address: "USA",
  };
  const student2: Student = {
    name: "Ramzan",
    age: 23,
    gender: "Male",
    address: "Sudi-Arub",
  };
  const res = [student1, student2];
  console.log(res);

  //! alias funtion--------------------------
  type Add = (num1: number, num2: number) => number;
  const add: Add = (num1, num2) => num1 * num2;
  console.log(add(20, 30));

  //! alias array--------------------
  type Count = number[];
  const arr: Count = [1, 2, 3, 4];
  for (let i of arr) {
    console.log(i); //print: 1,2,3,4
  }

  // for (let i = 0; i < arr.length; i++) console.log(arr[i]); //[1,2,3,4]
  //arr.forEach((itme) => console.log(itme)); //print: 1,2,3,4

  //! veriable-----------------------------
  type Name = string;
  type isAdmin = boolean;
  type NumberFirst = number;

  const firstName4: Name = "Rahim";
  console.log(firstName4)
}
