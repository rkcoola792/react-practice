import { react, useState, useEffect } from "react";

export default function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };
  const handleReset = () => {
    setIsRunning(false);
    setCount(0);
  };

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div className="flex flex-col gap-4 items-center justify-center mx-auto my-20 ">
      <p className="text-2xl">Timer</p>
      <div className="text-xl">{count}</div>
      <div className="flex gap-3">
        <button
          className="border border-gray-200 rounded-lg flex items-center justify-center p-2 cursor-pointer"
          onClick={handleStart}
        >
          Start
        </button>
        <button
          className="border border-gray-200 rounded-lg flex items-center justify-center p-2 cursor-pointer"
          onClick={handleStop}
        >
          Stop
        </button>
        <button
          className="border border-gray-200 rounded-lg flex items-center justify-center p-2 cursor-pointer"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
