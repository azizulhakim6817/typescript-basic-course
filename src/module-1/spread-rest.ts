{
  //! spread operator--------------------
  const person: string[] = ["Ali", "Ahmath"];
  const person2: string[] = ["Afshanul Islam", "Shayan"];
  person.push(...person2);

  console.log(person);

  //! object list-by default typescript added------------------------
  /* 
🔹 TypeScript Auto Type Inference (বাংলায় সহজভাবে)
TypeScript auto type inference মানে হলো—
👉 তুমি type না লিখলেও TypeScript নিজে থেকেই variable-এর type বুঝে নেয়। 
*/

  const mentor1 = {
    backend: "Azizul Hakim",
    mongoose: "Ali",
    prisma: "Shayan",
  };

  const mentor2 = {
    frontend: "Alal Uddin",
    cloud: "Ramzan",
    nextJs: "Sorna",
  };
  type Mentor = {
    backend?: string;
    mongoose?: string;
    prisma?: string;
    frontend?: string;
    cloud?: string;
    nextJs?: string;
  };

  const mentorList: Mentor = {
    ...mentor1,
    ...mentor2,
  };
  console.log(mentorList);

  //! Rest operator------------------------
  const greetfriends = (
    friend1: string,
    friend2: string,
    ...rest: string[]
  ) => {
    return `Hi ${friend1}, ${friend2}, Next-all-Name : ${rest}`;
  };

  const res = greetfriends("Ali", "Ramzan", "Shayan", "Sonia");
  console.log(res);

  //* Second fun: ------------
  const greetfriends1 = (...friend1: string[]) => {
    return `Hi ${friend1}`;
  };

  const res2 = greetfriends1("Ali", "Ramzan", "Shayan", "Sonia");
  console.log(res2);

  //* three fun: ------------
  const greetfriends2 = (...friend1: string[]) => {
    friend1.forEach((friend: string) => console.log(friend));
  };

  const res3 = greetfriends2("Ali", "Ramzan", "Shayan", "Sonia");
  console.log(res2);
}
