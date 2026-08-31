import { useState } from "react";

const arr = [
  { id: 1, name: "Raj", date: "2026-08-20", amount: 500 },
  { id: 2, name: "Amit", date: "2026-08-21", amount: 200 },
  { id: 3, name: "John", date: "2026-08-20", amount: 800 },
  { id: 4, name: "Rahul", date: "2026-08-22", amount: 1200 },
  { id: 5, name: "Priya", date: "2026-08-19", amount: 350 },
  { id: 6, name: "Neha", date: "2026-08-23", amount: 950 },
  { id: 7, name: "Vikas", date: "2026-08-21", amount: 700 },
  { id: 8, name: "Ankit", date: "2026-08-24", amount: 150 },
];
export default function DataTable() {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };


  const sortedData = [...arr].sort((a, b) => {
    const { key, direction } = sortConfig;

    if (!key) return 0;

    let valueA = a[key];
    let valueB = b[key];

    if (typeof valueA === "string") {
      valueA = valueA.toLowerCase();
      valueB = valueB.toLowerCase();
    }

    // -1 → A comes first
    //  1 → B comes first
    //  0 → same
    if (valueA < valueB) {
      return direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return direction === "asc" ? 1 : -1;
    }

    return 0;
  });

  return (
    <table className="w-full">
      <thead className="text-left">
        <tr>
          <th onClick={() => handleSort("id")}>ID</th>
          <th onClick={() => handleSort("name")}>Name</th>
          <th onClick={() => handleSort("date")}>Date</th>
          <th onClick={() => handleSort("amount")}>Amount</th>
        </tr>
      </thead>

      <tbody>
        {sortedData.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.date}</td>
            <td>{item.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
