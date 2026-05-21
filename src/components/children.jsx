import { useState, useEffect } from "react";
export default function Child() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount((prev) => prev + 1);
  }, []);

  return <h1>Child Component count {count}</h1>;
}
