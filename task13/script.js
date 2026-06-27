// Task 13 - Mini Employee Management System
let employee = {
    name: "Naveen",
    age: 28,
    department: "IT",
    salary: 32000
};

console.log("Employee Name : " + employee.name);
console.log("Employee Age : " + employee.age);
console.log("Department : " + employee.department);

let annualSalary = employee.salary * 12;
console.log("Annual Salary : " + annualSalary);

if (employee.salary > 30000) {
    console.log("Senior Employee");
} else {
    console.log("Junior Employee");
}