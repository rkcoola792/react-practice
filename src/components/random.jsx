import { useState } from "react";
function Child() {
  const [count, setCount] = useState(0);
  console.log("Child Render");

  return (
    <h1>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      Child
    </h1>
  );
}

function Random() {
  const [items, setItems] = useState([1, 2, 3]);

  items.push(4);

  console.log("items", items);
  setItems(items);

  return <>hi</>;
}

export default Random;
