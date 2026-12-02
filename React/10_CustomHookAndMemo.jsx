import React, { useMemo, useState } from "react";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((previousValue) => !previousValue);
  }

  return [value, toggle];
}

export default function CustomHookAndMemo() {
  const [showDetails, toggleDetails] = useToggle(false);
  const [number, setNumber] = useState(1);

  const squaredNumber = useMemo(() => {
    return number * number;
  }, [number]);

  return (
    <div>
      <h2>Advanced React Example</h2>
      <button onClick={toggleDetails}>
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && <p>This state is managed by a custom hook.</p>}

      <label>
        Number:
        <input
          type="number"
          value={number}
          onChange={(event) => setNumber(Number(event.target.value))}
        />
      </label>

      <p>Square: {squaredNumber}</p>
    </div>
  );
}
