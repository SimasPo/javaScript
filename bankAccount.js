class BankAccount {
    constructor (accountNumber, accountHolder, balance = 0){
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance = this.balance + amount;
        //console.log("The amount of " + amount + " is deposited. Now your balance is: " + this.balance)
        console.log(`The amount of $${amount} is deposited. Your current balance is $${this.balance}`);
    }
    /*withdraw(amount){
        this.balance = this.balance - amount;
        console.log("The amount of $ " + this.amount + "was withdrawn. Your current balanc is: $" + this.balance )
    }*/
    withdraw(amount){
        if (amount > this.balance) {
            console.log("Insuficiant funds. Your current balance is " + this.balance);
        } else { this.balance = this.balance - amount
        console.log("You withdrowed " + amount + " Your current balance is " + this.balance);
        };
    }
    checkBalance(){
        console.log("Account balance for " + this.accountHolder + " is: " + this.balance);
    }
};

/*const myAccount = new BankAccount(12345678, "Harry Poker", 0);
myAccount.deposit(500);
myAccount.deposit(200);
myAccount.withdraw(70);
console.log(myAccount);
console.log(myAccount.checkBalance());*/

export default BankAccount;
