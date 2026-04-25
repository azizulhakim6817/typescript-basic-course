{
  //* ternary, nullish colescing,
  //! ternary 0perator-------------------
  const age: number = 20;
  /* if (age > 10) {
    console.log("Adult");
  } else {
    console.log("Children");
  } */

  const isAdult = age > 10 ? "Adult" : "children";
  //console.log(isAdult);

  //! nullish coalescing operator----------------
  // null // undifined // ==> decision makeing------------
  const isAuthenticated = undefined; //null // undefined;
  const result = isAuthenticated ?? "Guess";
  //console.log(result);

  //! optional chaining ? and nullish------------------
  type UserName = {
    name: string;
    age?: number;
  };
  const user4: UserName = {
    name: "Hossen",
  };
  console.log(user4?.age); // undefined
  console.log(user4?.age ?? "Show"); // Show

  // npm i -g ts-node-dev
  // ts-node-dev --respawn --transpile-only ternary.ts
}
