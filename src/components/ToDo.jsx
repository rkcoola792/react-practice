import { react, useState } from "react";
export default function ToDo() {
  const [list, setList] = useState([]);
  const [id, setId] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [task, setTask] = useState({
    name: "",
    id: "",
    status: "",
  });

  const handleAdd = () => {
    setAddOpen((prev) => !prev);
  };
  const handleAddItem = () => {
    setList((prev) => [
      ...prev,
      { name: task.name, status: "pending", id: id },
    ]);
    setId((prev) => prev + 1);
  };

  const handleDone = (id) => {
    const updatedList = list.map((ele, index, arr) =>
      ele.id == id ? { ...ele, status: "Done" } : ele,
    );
    console.log("updated list", updatedList);
    setList(updatedList);
  };

  const handleDelete = (id) => {
    const updatedList = list.filter((ele) => ele.id !== id);
    setList(updatedList);
  };
  console.log("list", list);
  return (
    <div className="flex items-center justify-center my-32 flex-col gap-4 border border-gray-200 rounded w-80 h-auto mx-auto p-8">
      <div className="text-2xl">TO DO LIST</div>
      <button className="text-xl cursor-pointer" onClick={handleAdd}>
        Add items
      </button>
      {addOpen && (
        <div clasName="flex gap-2">
          <div className="flex gap-2 items-center ">
            <input
              placeholder="add your items"
              className="border border-gray-200 rounded p-2"
              onChange={(e) =>
                setTask({
                  name: e.target.value,
                })
              }
              value={task.name}
            ></input>
            <p onClick={handleAddItem}>Add</p>
          </div>
        </div>
      )}
      {list.length > 0 ? (
        <div>
          {list?.map((ele) => (
            <div key={ele.id} className="flex gap-2">
              <p className={`${ele.status == "Done" && "line-through"}`}>
                {ele.name}
              </p>
              <button onClick={() => handleDelete(ele.id)}>Delete</button>
              <button onClick={() => handleDone(ele.id)}>Done</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-xl text-gray-400">NO items in the list </div>
      )}
    </div>
  );
}
