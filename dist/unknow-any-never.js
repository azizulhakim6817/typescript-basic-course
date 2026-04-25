"use strict";
{
    //! unknow------------------------------
    //* unknow --> typeof check kre then result
    //* Type check করলে use করা যায়
    //* কারণ TypeScript জানে না এটা string কিনা
    //* unknown = “আমি জানি না type কী, আগে check করো” typeof
    //* any = “যা খুশি করো” (danger 😅)
    const data = 20;
    console.log(data);
    if (typeof data === "number") {
        console.log("Large number-20");
    }
    //* ----------
    const getSpeedInMeterPerSecond = (value) => {
        if (typeof value === "number") {
            const convertedSpeed = (value * 1000) / 3600;
            console.log(`The speed is ${convertedSpeed} ms^-1`);
        }
        if (typeof value === "string") {
            const [result, unit] = value.split(" ");
            const convertNumber = (parseFloat(result) * 1000) / 3600;
            console.log(`The speed is ${convertNumber} ms^-1`);
        }
    };
    getSpeedInMeterPerSecond("1000 kmh^-1");
    //! never --> Error throw করলে never---------
    /*   function throwError(message: string): never {
      throw new Error(message);
    }
    throwError("user is not find");
    */
    // npm i -g ts-node-dev
    // ts-node-dev --respawn --transpile-only unknow-any-never.ts
}
