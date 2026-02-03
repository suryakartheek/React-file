import React, { useRef } from 'react';
const inputRef = useRef(null);

const focusInput = () => {
  inputRef.current.focus();
};


return (
  <div>
    <input ref={inputRef} type="text" />
    <button onClick={focusInput}>Focus the input</button>
  </div>
);

export default inputRef;