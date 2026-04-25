{
  //! abstraction-------------------------------
  /* 👉 implements = “এই interface-এর সব rule আমাকে মানতেই হবে” 
     👉implements = interface follow করা বাধ্যতামূলক*/
  interface Vechicle1 {
    startEngine(): void;
    stopEngine(): void;
  }

  class Car1 implements Vechicle1 {
    startEngine(): void {
      console.log("I am strarting the car engine");
    }
    stopEngine(): void {
      console.log("I am stopping the car engine");
    }
  }
  const driving = new Car1();
  driving.startEngine();
  driving.stopEngine();

  //! -------------------------------------
  abstract class Car2 {
    abstract booking(): void;
    abstract product(): void;
  }

  class ToyotaCar extends Car2 {
    booking(): void {
      console.log("This is booking restoraunt");
    }
    product(): void {
      console.log("This product purchase by Ali");
    }
  }

  const getBookingProduct = new ToyotaCar();
  getBookingProduct.booking(); // This is booking restoraunt
  getBookingProduct.product(); // This product purchase by Ali
  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only abstraction.ts
}
