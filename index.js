import BankAccount from './bankAccount.js';

const AccountNr1 = new BankAccount(1122334455, "Bella Mabela", 0);
const AccountNr2 = new BankAccount(1212232334, "Manly Guy", 0);

// Deposit money to account
AccountNr1.deposit(250);
AccountNr2.deposit(100);
// Withdraw money from account
AccountNr1.withdraw(30);
AccountNr2.withdraw(70);
// Check account balance
AccountNr1.checkBalance();
AccountNr1.checkBalance();
