import React from "react";

export default function ListsAndKeys() {
  const students = ["Meenal", "Riya", "Aman", "Karan"];

  return (
    <div>
      <h2>Students</h2>
      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </div>
  );
}
