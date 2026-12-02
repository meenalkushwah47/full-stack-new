import React from "react";

function JSXAndExpressions() {
  const name = "Meenal";
  const year = 2026;

  return (
    <div>
      <h1>Welcome, {name}!</h1>
      <p>Current year: {year}</p>
      <p>2 + 3 = {2 + 3}</p>
    </div>
  );
}

export default JSXAndExpressions;
