import { useState } from "react";
import Child from "./children"


export default function Random() {

  const [count, setCount] = useState(0);

  return (
    <div>

      <button
        onClick={() => setCount(count + 1)}
      >
        {count}
      </button>

      <Child />

    </div>
  );
}