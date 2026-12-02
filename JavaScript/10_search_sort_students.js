/*
TASK 10: Student Search and Ranking
Topics: array methods, sorting, searching
Sort students by marks and find a student by name.
*/

const students = [
  { name: "Aarav", marks: 76 },
  { name: "Meenal", marks: 91 },
  { name: "Riya", marks: 84 },
  { name: "Kabir", marks: 68 }
];

const ranking = [...students].sort((a, b) => b.marks - a.marks);
console.log("Ranking:");
ranking.forEach((student, index) => {
  console.log(`${index + 1}. ${student.name} - ${student.marks}`);
});

const searchedName = "Meenal";
const foundStudent = students.find(
  student => student.name.toLowerCase() === searchedName.toLowerCase()
);

console.log("Search result:", foundStudent ?? "Student not found");
