import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);  // Declaring state

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment ➕</button>
      <button onClick={() => setCount(count - 1)}>Decrement ➖</button>
    </div>
  );
}

export default Counter;