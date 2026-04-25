{
  //! constraint-------------------------
  /* Summary:-----------------------------
-T = generic type
-extends = constraint (restriction)
-constraint use করি যখন:
-specific property দরকার
-safe code লিখতে চাই 
-student-এর মধ্যে name থাকতেই হবে -----------*/

  const constraintToStudent = <
    T extends { name: string; id: number; email: string; designation: string },
  >(
    student: T,
  ) => {
    const course = "Next level development";
    return {
      ...student,
      course,
    };
  };

  const student = constraintToStudent({
    id: 12233,
    name: "Aziz",
    email: "aziz@gmail.com",
    designation: "developer",
    address: "Dhaka",
  });
  const student2 = constraintToStudent({
    id: 12233,
    name: "Aziz",
    email: "aziz@gmail.com",
    designation: "Jonior developer",
    address: "Dhaka",
    location: "Bonani",
  });
  //console.log(student2);

  //! generic constraint with (keyof) operator----------------------------
  type Vehicle = {
    bike: string;
    car: string;
    ship: string;
  };

  // type Owner = "bike" | "car" | "ship"
  // type Owner2 = keyof Vehicle;

  //* function----------------------------------------
  const genericKeyon = <X, Y extends keyof X>(obj: X, key: Y) => {
    return obj[key];
  };
  const student4 = {
    id: 12233,
    name: "Aziz",
    email: "aziz@gmail.com",
    designation: "Jonior developer",
    address: "Dhaka",
    location: "Bonani",
  };

  const result = genericKeyon(student4, "name");
  console.log(result);
  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only constraints.ts
}
