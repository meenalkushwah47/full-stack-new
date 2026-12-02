/*
TASK 1: Student Profile
Topics: variables, data types, template literals
Create a student profile and print a short introduction.
*/

const studentName = "Meenal";
const course = "AIML";
const year = 3;
const skills = ["JavaScript", "HTML", "CSS"];

const introduction = `Hi, I am ${studentName}. I study ${course}, and I am in year ${year}.`;
console.log(introduction);
console.log("My skills:", skills.join(", "));
