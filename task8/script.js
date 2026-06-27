// Task 8 - Website Login Check

let username = "admin";
let password = "1234";

let enteredUsername = prompt("Enter your username:");
let enteredPassword = prompt("Enter your password:");

if (enteredUsername === username && enteredPassword === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}