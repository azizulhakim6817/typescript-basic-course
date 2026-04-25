{
  // Reference---Object-----------------
  const user: {
    readonly company: "PH Developer"; // type--> leteral types
    firstName: string;
    middleName: string;
    lastName: string;
    contact?: number; // have a number and have not a number
    isMarried: boolean;
  } = {
    company: "PH Developer",
    firstName: "Md: ",
    middleName: "Azizul",
    lastName: "Hakim",
    isMarried: true,
  };

  // user.company = "dd"; // immutable / not change dada
  console.log(user.company);
}
