{
  //! generic type alias Array -----------------------------
  type GenericArrayString = Array<string>;
  type GenericArrayNumber = Array<number>;
  type GenericArrayBoolean = Array<boolean>;

  //! T------------------
  type GenericArrayT<T> = Array<T>;

  //🔸 Simple nickname (basic case)------------------
  type Name = string;
  type ID = string | number;
  type Add = (a: number, b: number) => number;

  //------------------------------------------------
  const rollNumber: number[] = [1, 2, 3];
  const rollNumber2: Array<number> = [1, 2, 3];
  const rollNumber3: GenericArrayNumber = [1, 2, 3];
  const rollNumber4: GenericArrayT<number> = [1, 2, 3];

  const metors: string[] = ["Ali", "Rahim"];
  const metors1: Array<string> = ["Ali", "Rahim"];
  const metors2: GenericArrayString = ["Ali", "Rahim"];
  const metors4: GenericArrayT<string> = ["Ali", "Rahim"];

  const booleanArray: boolean[] = [true, false];
  const booleanArray2: Array<boolean> = [true, false];
  const booleanArray3: GenericArrayBoolean = [true, false];
  const booleanArray4: GenericArrayT<boolean> = [true, false];

  //! object ----------------------------------------
  //! generic type object---------------------------
  const user: GenericArrayT<{ name: string; age: number }> = [
    { name: "Ali", age: 24 },
    { name: "Masud", age: 2000 },
  ];

  //* type alias + interface -----------
  type UserType = { name: string; age: number };

  const user3: GenericArrayT<UserType> = [
    { name: "Ali", age: 24 },
    { name: "Masud", age: 2000 },
  ];

  //* interface-------------------------
  interface UserInterface {
    name: string;
    age: number;
  }

  const user4: GenericArrayT<UserInterface> = [
    { name: "Ali", age: 24 },
    { name: "Masud", age: 2000 },
  ];

  //! functions ----------------------------------------
  //! generic type Function---------------------------
  type AddFunction = (x: number, y: number) => number;
  const add: AddFunction = (x, y) => x + y;

  //! generic tuple --------------------------------------
  type GenericTuple<X, Y> = [X, Y];
  const tupleArray: GenericTuple<string, string> = ["Ali", "intentively"];

  const user2: GenericTuple<number, { name: string; email: string }> = [
    132,
    { name: "Ali", email: "aklj@alkj.com" },
  ];

  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only assertion.ts
}
