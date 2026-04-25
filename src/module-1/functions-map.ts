{
  // Normal function-----
  // Arrow function-------
  //Anonymous Function
  // array to map
  function add(num1: number, num2: number = 20): number {
    return num1 + num2;
  }
  let total = add(30, 10);
  console.log(total);

  //arrow---------
  const addNumber = (num3: number, num4: number): number => num3 - num4;
  let subNumber = addNumber(60, 40);
  console.log(subNumber);

  //! object --> function ---> method--------
  const poorUser = {
    fullName: "Ali",
    balance: 20,
    addBalance(balance: number): number {
      return this.balance;
    }, // Anonymous Function
  };
  const poorUser1 = {
    fullName: "Ali",
    balance: 20,
    addBalance(balance: number): string {
      return `Balance ${this.balance}, ${this.fullName}`;
      //return `Balance: ${this.balance}`;
    }, // Anonymous Function
  };

  // Array-------------
  const arr: number[] = [1, 2, 3];
  const newArray: number[] = arr.map((elem: number): number => elem * elem);
}
