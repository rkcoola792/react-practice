import { react, useState, useEffect } from "react";
import ShimmerUi from "./shimmerUi";
export default function Shimmer() {
  const [memes, setMemes] = useState([]);

  const fetchQuotes = async () => {
    const res = await fetch("https://dummyjson.com/quotes");
    const json = await res.json();
    setMemes(json.quotes);
  };

  useEffect(() => {
    fetchQuotes();
  }, []);
  console.log("memes", memes);
  return (
    <div className="grid grid-cols-5 gap-4 m-8">
      {memes.length> 0 ? (
        memes.map((ele) => (
          <div className="h-50 border border-gray-200 flex flex-col gap-2 p-4 bg-blue-100 flex flex-col justify-between">
            <p className="text-xl">{ele.quote}</p>
            <p className="text-2xl">{ele.author}</p>
            <p></p>
          </div>
        ))
      ) : (
        <ShimmerUi></ShimmerUi>
      )}
    </div>
  );
}
