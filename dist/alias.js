"use strict";
{
    const student1 = {
        name: "Ali",
        age: 13,
        gender: "Male",
        contact: "019183244",
        address: "USA",
    };
    const student2 = {
        name: "Ramzan",
        age: 23,
        gender: "Male",
        address: "Sudi-Arub",
    };
    const res = [student1, student2];
    console.log(res);
    const add = (num1, num2) => num1 * num2;
    console.log(add(20, 30));
    const arr = [1, 2, 3, 4];
    for (let i of arr) {
        console.log(i); //print: 1,2,3,4
    }
    const firstName4 = "Rahim";
    console.log(firstName4);
}
