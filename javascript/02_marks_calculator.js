/*
TASK 2: Marks Calculator
Topics: operators, conditionals
Calculate total, percentage, and grade from 5 subjects.
*/

const marks = [78, 85, 92, 69, 88];

const total = marks.reduce((sum, mark) => sum + mark, 0);
const percentage = total / marks.length;

let grade;
if (percentage >= 90) {
  grade = "A";
} else if (percentage >= 80) {
  grade = "B";
} else if (percentage >= 70) {
  grade = "C";
} else {
  grade = "Needs improvement";
}

console.log("Total marks:", total);
console.log("Percentage:", percentage.toFixed(2) + "%");
console.log("Grade:", grade);
