import { useEffect, useState } from 'react';
import './App.css';

function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const handleStop = () => {
    setIsRunning(false);
  };
  const handleStart = () => {
    setIsRunning(true);
  };
  const handleReset = () => {
    setIsRunning(false);
    setCount(0);
  };
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setCount((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsRunning(false);
            alert(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);
  return (
    <div className="">
      <h1>Timer</h1>
      <input
        placeholder="enter time in second"
        onChange={(e) => setCount(e.target.value)}
        value={count}
      />
      <div className="mt-4">
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleReset}>Pause</button>
      </div>
      {count}
    </div>
  );
}

export default Timer;
