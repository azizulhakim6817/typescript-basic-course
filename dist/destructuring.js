"use strict";
{
    //! Object destricturing-------------------------
    const user = {
        id: 344,
        name: {
            firstName: "Mezbaul",
            lastName: "Abedin",
        },
        contactNo: "209u4320",
        address: "Sarial",
    };
    const { contactNo, name: { firstName, lastName: name3 }, } = user;
    //console.log(contactNo, firstName, lastName);
    //! Array destructuring---------------------------
    const myFriends = ["Ali", "sorna", "shayan", "Alal", "Tania"];
    const [name1, name2, ...rest] = myFriends;
    console.log(rest); // "shayan", "Alal", "Tania"
}
