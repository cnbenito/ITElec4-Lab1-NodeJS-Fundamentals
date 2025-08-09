// Import the utility function from utils.js
const { hasPassingGrade } = require('./utils.js');

// Part 1: Variables, Data Types, and Functions

// 1. Declare Variables
const studentName = "BENITO, Carlos Nicolai Libang";
const grades = [95, 98, 96, 95, 90];
const studentDetails = {
    major: "BS Information Technology",
    year: 4
};

// 2. Create a Function
const calculateAverage = (numbers) => {
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    return sum / numbers.length;
};

// 3. Use the Function and Log Output
const averageGrade = calculateAverage(grades);

console.log(`Student: ${studentName}`);
console.log(`Major: ${studentDetails.major}`);
console.log(`Year: ${studentDetails.year}`);
console.log(`Grades: ${grades.join(", ")}`);
console.log(`Average Grade: ${averageGrade}`);

// Part 2: Working with Modules

if (hasPassingGrade(averageGrade)) {
    console.log("Congratulations! You have a passing average.");
} else {
    console.log("You need to improve your average grade.");
}
