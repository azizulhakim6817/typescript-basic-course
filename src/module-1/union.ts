{
  /* 
🧠 সহজভাবে মনে রাখো
👉 Intersection = AND (সব লাগবে)
👉 Union = OR (একটা হলেই হবে) 
*/

  //! union types-----------------------
  type frontendDeveloper = "FakibarDeveloper" | "JuniorDeveloper";
  const developer: frontendDeveloper = "JuniorDeveloper";
  console.log(developer);

  //! union object--------------
  type User = {
    name: string;
    gender: "male" | "female";
    bloodGroup: "+O" | "B+" | "AB+";
  };
  const user1: User = {
    name: "Alal Uddin",
    gender: "male",
    bloodGroup: "+O",
  };
  console.log(user1);
}

//! intersection type ->Intersection = AND (সব লাগবে)-----------------------
type frontendDeveloper = {
  skill: string[];
  designation1: "Frontend Developer";
};
type backendDeveloper = {
  skill: string[];
  designatio2: "Backend Developer";
};
type FullstackDeveloper = frontendDeveloper & backendDeveloper;

const fullstackDeveloper: FullstackDeveloper = {
  skill: ["HTML", "CSS", "Next.js", "Express.js", "Node.js"],
  designation1: "Frontend Developer",
  designatio2: "Backend Developer",
};
console.log(fullstackDeveloper);

// node union.ts
 
// npm i -g ts-node-dev
// ts-node-dev --respawn --transpile-only union.ts