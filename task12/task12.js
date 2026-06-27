// Task 12 - Banking Application
let balance = prompt("Enter your current balance:");

let withdraw = prompt("Enter withdraw amount:");

balance = Number(balance);
withdraw = Number(withdraw);

if (withdraw <= balance) {
    let remainingBalance = balance - withdraw;
    console.log("Transaction Successful");
    console.log("Remaining Balance : " + remainingBalance);
} else {
    console.log("Insufficient Balance");
}