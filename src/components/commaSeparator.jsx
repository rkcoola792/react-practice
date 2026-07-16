import { useState } from "react";
function CommaSeparator() {
  const [input, setInput] = useState("");
  const [commaValue, setCommaValue] = useState("");
  const [removeChar, setRemoveChar] = useState("");
  const [modifiedInput, setModifiedInput] = useState("");
  const handleClick = () => {
    let res = "";
    for (let i = 0; i < input.length; i++) {
      res = res + input[i] + ",";
    }
    setCommaValue(() => res.slice(0, res.length - 1));
  };

  const handleRemove = () => {
    let updatedInput = input
      .split("")
      .filter((ele, index) => ele !== removeChar);
    setModifiedInput(updatedInput);

  };
  console.log(input);
  return (
    <div className="flex flex-col gap-4 ">
      <div className="flex gap-4 items-center ">
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          className="border"
        ></input>
        <div
          className="w-40 h-10 flex items-center justify-center bg-blue-100"
          onClick={handleClick}
        >
          Button
        </div>
        <div>{commaValue}</div>
      </div>
      <div className="flex gap-4">
        <input
          className="border"
          onChange={(e) => setRemoveChar(e.target.value)}
          value={removeChar}
        ></input>
        <div
          className="w-40 h-10 flex items-center justify-center bg-blue-100"
          onClick={handleRemove}
        >
          Remove
        </div>
        <div>{modifiedInput}</div>
      </div>
    </div>
  );
}

export default CommaSeparator;
