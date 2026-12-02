import React from "react";

function StudentCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Course: {props.course}</p>
    </div>
  );
}

export default function PropsExample() {
  return (
    <div>
      <StudentCard name="Meenal" course="AIML" />
      <StudentCard name="Riya" course="Computer Science" />
    </div>
  );
}
