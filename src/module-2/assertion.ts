{
  //! assertion --------------
  //! try-catch----------------
  type CustomError = {
    message: string;
  };

  try {
    const add = (
      value: string | number | undefined,
    ): string | number | undefined => {
      if (typeof value === "string") {
        const convertValue = parseFloat(value) * 1000;
        return `The converted value is : ${convertValue} gm.`;
      }
      if (typeof value === "number") {
        return value * 1000;
      }
    };
    const result = add(2) as number;
    const result2 = add("4") as string;
    console.log(result, result2);

  } catch (error) {
    console.log((error as CustomError).message);
  }

  //! ------------------------------------
  // npm i -g ts-node-dev
  // ts-node-dev --respawn --transpile-only assertion.ts
}
