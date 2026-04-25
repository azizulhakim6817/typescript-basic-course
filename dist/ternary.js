"use strict";
var _a;
{
    //* ternary, nullish colescing,
    //! ternary 0perator-------------------
    const age = 20;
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
    const result = isAuthenticated !== null && isAuthenticated !== void 0 ? isAuthenticated : "Guess";
    const user4 = {
        name: "Hossen",
    };
    console.log(user4 === null || user4 === void 0 ? void 0 : user4.age); // undefined
    console.log((_a = user4 === null || user4 === void 0 ? void 0 : user4.age) !== null && _a !== void 0 ? _a : "Show"); // Show
    // npm i -g ts-node-dev
    // ts-node-dev --respawn --transpile-only ternary.ts
}
