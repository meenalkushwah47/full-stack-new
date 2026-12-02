import React, { useState } from "react";

export default function EventsAndConditional() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleClick() {
    setIsLoggedIn(!isLoggedIn);
  }

  return (
    <div>
      <h2>{isLoggedIn ? "Welcome back!" : "Please log in"}</h2>
      <button onClick={handleClick}>
        {isLoggedIn ? "Log out" : "Log in"}
      </button>
    </div>
  );
}
