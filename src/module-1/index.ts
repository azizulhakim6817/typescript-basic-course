{
  let firstName: string = "Azizul Hakim";
  console.log(firstName);

  //Basic Data Type----------:
  //! String-------------
  const firstName1: string = "Shayan";
  console.log("string", firstName1);

  //!number-----------
  const num: number = 1234;
  console.log("Number", num);
  //! boolean------------------
  const isAdmin: boolean = true;
  console.log("Boolean", isAdmin);

  //! null ------------------------
  const x: null = null;
  console.log("Null", x);

  //! undefinded-------------
  const y: undefined = undefined;
  console.log("undefinded", y);

  //! error----------
  let a: number;
  a = 34;
  /*
a = "hello";
a = true; 
*/
  console.log(a);

  //!Array------------
  const friends: string[] = ["Raj", "Ali", "Shayan"];
  friends.push("Ramzan");
  console.log(friends);

  const numbersArray: number[] = [1, 2, 3];
  numbersArray.push(44);
  console.log(numbersArray);

  //!tuple array------------------------
  let coordinates: [number, string, boolean] = [2, "Ali", true];
  console.log(coordinates);

  let orderCheck: [number, number] = [2, 3];
  //coordinates1.push("Sonia");
  orderCheck.push(10);
  console.log(orderCheck);
}
