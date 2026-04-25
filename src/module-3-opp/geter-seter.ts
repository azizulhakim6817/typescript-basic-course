{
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
      // seter and property aceess opinion-------------
      set setBalanceDeposit(amount: number) {
        this._balance = this._balance + amount;
      }
      // geter and property aceess opinion-------------
      get getBalanceDeposit() {
        return this._balance;
      }
    }

    // find user all informations--------------------------------
    const bankAccount = new BankAccount(122, "Ali", 1000);
    console.log("User Infomation : ", bankAccount);

    // add diposite amount-----------------------
    const setBalanceDepositUsers = (bankAccount.setBalanceDeposit = 40);
    console.log(setBalanceDepositUsers);
    
    // geter and property aceess opinion--_balance-----------
    const getUserDepositFund = bankAccount.getBalanceDeposit;
    console.log(getUserDepositFund);
    //* npm i -g ts-node-dev
    //* ts-node-dev --respawn --transpile-only geter-seter.ts
  }
}
