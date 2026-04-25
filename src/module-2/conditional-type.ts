{
  //! conditional type--------------------
  type a1 = number;
  type b1 = undefined;

  type x = a1 extends null ? true : false;
  type y = a1 extends null ? true : b1 extends undefined ? undefined : any;

  //!---------------------------------------
  type Sheikh = {
    bike: string;
    car: string;
    ship: string;
    plan: string;
  };
  type CheckVhicle<T> = T extends keyof Sheikh ? true : false;
  type HasPlane = CheckVhicle<"plan">; // find---> plan: string;

  //!------------------------------------
  type AreaString<T> = {
    [key in keyof T]: T[key];
  };
  
  const area1: AreaString<{ height: string; width: number }> = {
    height: "100",
    width: 50,
  };
}
