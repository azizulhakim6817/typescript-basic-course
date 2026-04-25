{
  //! interface--&--> extends---add-----------------------
  /* 👉 interface হলো object-এর structure/blueprint define করার জন্য ব্যবহার হয়
         মানে—একটা object-এ কোন property থাকবে, তাদের type কী—আগে থেকেই বলে দেওয়া। */
  interface User1 {
    name: string;
    age: number;
  }
  interface UserRole1 extends User1 {
    role: string;
  }
  const user1: UserRole1 = {
    name: "Aziz",
    role: "user",
    age: 30,
  };
  console.log(user1);

  //! type---intersetion----add--------------------
  /* 👉 Intersection (&) মানে একাধিক type কে একসাথে combine করা
         অর্থাৎ: সবগুলো type-এর property একসাথে থাকতে হবে 
  */
  //*  type---&----intersetion---addd--------------------------
  type User2 = { name: string; age: number };
  type UserRole2 = User2 & { role: string };

  const user2: UserRole2 = {
    name: "Ali",
    role: "Admin",
    age: 13,
  };
  console.log(user2);

  /* type PersonStudent = Person & Student; */

  //! interface in type used (extends)---------------------

  //! js--> Object{}, array---> Object{}, function----> Object{}
}

//! ------------------------------------
// npm i -g ts-node-dev
// ts-node-dev --respawn --transpile-only interface.ts
