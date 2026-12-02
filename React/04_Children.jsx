import React from "react";

function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function ChildrenExample() {
  return (
    <Card title="My React Card">
      <p>This paragraph is passed as children.</p>
      <button>Click me</button>
    </Card>
  );
}
