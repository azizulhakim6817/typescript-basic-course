"use strict";
{
    // Normal function-----
    // Arrow function-------
    //Anonymous Function
    // array to map
    function add(num1, num2 = 20) {
        return num1 + num2;
    }
    let total = add(30, 10);
    console.log(total);
    //arrow---------
    const addNumber = (num3, num4) => num3 - num4;
    let subNumber = addNumber(60, 40);
    console.log(subNumber);
    //! object --> function ---> method--------
    const poorUser = {
        fullName: "Ali",
        balance: 20,
        addBalance(balance) {
            return this.balance;
        }, // Anonymous Function
    };
    const poorUser1 = {
        fullName: "Ali",
        balance: 20,
        addBalance(balance) {
            return `Balance ${this.balance}, ${this.fullName}`;
            //return `Balance: ${this.balance}`;
        }, // Anonymous Function
    };
    // Array-------------
    const arr = [1, 2, 3];
    const newArray = arr.map((elem) => elem * elem);
}
