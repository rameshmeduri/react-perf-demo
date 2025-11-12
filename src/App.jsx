import React, { useState, useCallback } from 'react';
import ChildComponent from './ChildComponent';

function App() {
  const [counter, setCounter] = useState(0);
  const [input, setInput] = useState("");

  // This function is memoized with 'useCallback'.
  // It will only be re-created if its dependency ('counter') changes.
  // This prevents ChildComponent from re-rendering every time the 'input' state changes.
  const updateCounterFromChild = useCallback(() => {
    setCounter(counter + 1);
  }, [counter]); // The function "depends on" the 'counter' value

  console.log("Parent (App) is rendering");

  return (
    <div className="App">
      <h1>Parent Component</h1>
      <h2>Counter: {counter}</h2>
      
      {/* This button updates the parent's 'counter' state */}
      <button onClick={() => setCounter(counter + 1)}>
        +1 (from Parent)
      </button>
      
      <br />
      <br />

      {/* This input updates the parent's 'input' state */}
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Type to test re-renders"
      />
      <p>Input: {input}</p>

      <hr />
      
      {/* - 'counter' is passed as a prop.
        - 'updateCounter' (the memoized function) is passed as a prop.
      */}
      <ChildComponent 
        counter={counter} 
        updateCounter={updateCounterFromChild} 
      />
    </div>
  );
}

// export default App;



import React, { useMemo } from 'react';

function ChildComponent({ counter, updateCounter }) {
  
  console.log("ChildComponent is rendering");

  // This is a "pretend" expensive calculation shown in the video.
  // 'useMemo' caches the result. It will only re-run the calculation
  // if a value in its dependency array changes.
  // Since the array is empty [], it only runs ONCE when the component first mounts.
  const expensiveCalculation = useMemo(() => {
    console.log("ChildComponent: Running EXPENSIVE calculation...");
    let num = 0;
    // The video uses 500 million, which can freeze the browser.
    for (let i = 0; i < 500000000; i++) {
      num += 1;
    }
    return num;
  }, []); // Empty dependency array means this runs only once.

  return (
    <div>
      <h2>Child Component</h2>
      <h3>Counter from parent: {counter}</h3>
      
      {/* This button calls the 'updateCounter' function from the parent */}
      <button onClick={updateCounter}>
        +1 (from Child)
      </button>
      
      <p>Result of expensive calculation: {expensiveCalculation}</p>
    </div>
  );
}

// React.memo wraps the component.
// It performs a "shallow comparison" on the props and prevents a re-render
// if the props have not changed.
// export default React.memo(ChildComponent);