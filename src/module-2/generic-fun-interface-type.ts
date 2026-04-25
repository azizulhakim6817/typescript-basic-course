{
  //! generic function with interface & type alais------------------------------
  //* function generic--------------------
  const createArray = (param: string): string[] => {
    return [param];
  };
  // createArray("Bangladesh");

  // string generic one paramiter--------------
  const createArrayGeeneric = <T>(param: T): T[] => {
    return [param];
  };
  createArrayGeeneric<number>(2234);

  // function generic type--Tuple array----------
  const add = <T, Q>(param1: T, param2: Q): [T, Q] => {
    return [param1, param2];
  };

  const result1 = add<string, number>("Bangladesh", 3000);

  const result3 = add<{ name: string; age: number }, number>(
    { name: "UK", age: 44 },
    3000,
  );
  // console.log(result1, result3);

  //---type-interface---------
  type User4 = { name: string; age: number };
  interface User5 {
    name: string;
    age: number;
  }
  const result4 = add<User4, number>({ name: "USA", age: 34 }, 3000);
  // console.log(result4);

  //* obj-1 normal----------
  const res2 = createArrayGeeneric<{ name: string; age: number }>({
    name: "Azizul",
    age: 27,
  });
  createArrayGeeneric({ name: "Ali", age: 345 });

  // type obj-2------------------------
  type User = { name: string; age: number };
  const res3 = createArrayGeeneric<User>({
    name: "Azizul",
    age: 27,
  });
  // console.log(res3);

  //! generic function with obj --------------------------------------
  const addCourseStudent = <T>(student: T) => {
    const course = "Next Level Web Development";
    return {
      ...student,
      course,
    };
  };

  const studentResult = addCourseStudent({
    name: "Azizul hakim",
    age: 444,
  });
  const studentResult3 = addCourseStudent({
    name: "Sorna Akhter",
    age: 50000,
  });
  console.log(studentResult3);

  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only generic-fun-interface-type.ts
}
