{
  //! access modifiers-------------------------------
  class BankAccount {
    public readonly id: number;
    public name: string;
    //private _balance: number;
    protected _balance: number;

    constructor(id: number, name: string, _balance: number) {
      this.id = id;
      this.name = name;
      this._balance = _balance;
    }
    public addDeposit(anmount: number) {
      return (this._balance = this._balance + anmount);
    }
    public getDeposit() {
      return this._balance;
    }
  }

  //* The Student class can not accesss to the _balance property of the BankAmount class-
  //* child class access (protected name: string)
  class Student extends BankAccount {
    constructor(id: number, name: string, _balance: number) {
      super(id, name, _balance);
    }
    test() {
      return this._balance;
    }
  }
  // find user all informations--------------------------------
  const bankAccount = new BankAccount(122, "Ali", 10);
  console.log("User Infomation : ", bankAccount);

  // add diposite amount-----------------------
  const addUserDeposite = bankAccount.addDeposit(20);
  console.log(addUserDeposite);
  // get deposite total amount--------------------------------
  const getUserDepositFund = bankAccount.getDeposit();
  console.log(getUserDepositFund);

  //! student =========================
  const protectedStudent = new Student(1, "Azizul", 5000);
  //console.log(protectedStudent.test());
  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only Access-modifiers.ts
}
