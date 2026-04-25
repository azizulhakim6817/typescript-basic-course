{
  //! typeof & in ---guard------------------------------------------
  type Alphaneumeric = string | number;
  const add = (param1: Alphaneumeric, param2: Alphaneumeric): Alphaneumeric => {
    if (typeof param1 === "number" && typeof param2 === "number") {
      return param1 + param2;
    } else {
      return param1.toString() + param2.toString();
    }
  };

  console.log(add("10", "20"));
  console.log(add(10, 20));

  //! in -guard---------------------------------------------------
/* 
instanceof → "এটা কি Dog class থেকে জন্মেছে?" 🏠
in → "এর কাছে কি breed আছে?" 🔍
is → "আমি নিজে যাচাই করে বলছি — এটা Dog!" 🧠 */
  /* in কী?
in operator চেক করে যে কোনো property কোনো object এর মধ্যে আছে কিনা। এটি true অথবা false return করে। */
  type NormalUser = { name: string };
  type AdminUser = { name: string; role: "admin" };

  const getUser = (user: NormalUser | AdminUser) => {
    if ("role" in user) {
      console.log(`My name is ${user.name} and my role is ${user.role}`);
    } else {
      console.log(`My name is ${user.name}`);
    }
  };

  const normalUser: NormalUser = {
    name: "Azizul Hakim",
  };
  const adminUser: AdminUser = {
    name: "Md: Shayan",
    role: "admin",
  };

  getUser(normalUser); // My name is Azizul Hakim
  getUser(adminUser); // My name is Md: Shayan and my role is admin
  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only typeof-in.ts
}
