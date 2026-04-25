{
  //! static---------------------------------
  class Counter {
    static count: number = 0;

    // increment-----------
    static increment() {
      return (Counter.count = Counter.count + 1);
    }
    static decrement() {
      return (Counter.count = Counter.count - 1);
    }
  }

  // const instanceResult = new Counter();
  console.log("1st count", Counter.increment());
  console.log("1st count", Counter.increment());

  // const instanceResult2 = new Counter();
  console.log("2st count", Counter.increment());
  console.log("2st count", Counter.increment());

  //!----------------------------------------------------------
  class Counter1 {
    count: number = 0;

    // increment-----------
    increment1() {
      return (this.count = this.count + 1);
    }
    decrement1() {
      return (this.count = this.count - 1);
    }
  }

/*   const instanceResult1 = new Counter1();
  console.log("1st count", instanceResult1.increment1());
  console.log("1st count", instanceResult1.increment1());

  const instanceResult2 = new Counter1();
  console.log("2st count", instanceResult2.increment1());
  console.log("2st count", instanceResult2.increment1()); */

  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only static.ts
}
