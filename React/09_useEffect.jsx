import React, { useEffect, useState } from "react";

export default function UseEffectExample() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setSeconds((previousSeconds) => previousSeconds + 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return <h2>Component has been active for {seconds} seconds.</h2>;
}
