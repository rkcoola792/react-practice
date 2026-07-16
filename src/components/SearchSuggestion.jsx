import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";

export default function SearchSuggestion() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const cache = useRef({});
  const count = useSelector((store) => store.counter.value);
  const search = async (q) => {
    if (!q) {
      setSuggestions([]);
      return;
    }
    if (cache.current[q]) {
      setSuggestions(cache.current[q]);
      return;
    }
    try {
      const res = await fetch(
        `https://www.google.com/complete/search?q=${q}&client=firefox`,
      );
      const json = await res.json();
      cache.current[q] = json[1];
      setSuggestions(json[1]);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => search(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="p-6 max-w-md">
      <div>Count : {count  }</div>
      <div className="relative">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your query..."
          className="w-full border border-gray-300 h-10 rounded px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {suggestions.length > 0 && (
          <div className="absolute top-11 left-0 w-full bg-white border border-gray-200 rounded shadow-md z-10">
            {suggestions.map((item, i) => (
              <div
                key={i}
                onClick={() => {
                  setQuery(item);
                  setSuggestions([]);
                }}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
