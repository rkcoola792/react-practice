import { useState } from "react";
import SearchSuggestion from "./components/SearchSuggestion";
import InfiniteScroll from "./components/InfiniteScroll";
import Event from "./components/eventDelegation";
import Timer from "./components/timer";
import ToDo from "./components/ToDo";
import Shimmer from "./components/simmer";
import Accordion from "./components/accordian";
import Random from "./components/Random";
import Comments from "./components/nestedComments";
import Counter from "./components/redux";
import FileExplorer from "./components/fileExplorer";
import CommaSeparator from "./components/commaSeparator";
import Practice from "./components/practice";
import Table from "./components/dataTable";
import Form from "./components/Form";
import Modal from "./components/modal";
const topics = [
  {
    id: "search",
    label: "Search Suggestions",
    component: <SearchSuggestion />,
  },
  { id: "scroll", label: "Infinite Scroll", component: <InfiniteScroll /> },
  // { id: "toDo", label: "To DO", component: <ToDo /> },
  // { id: "event", label: "Event Delegation", component: <Event /> },
  // { id: "timer", label: "Timer", component: <Timer /> },
  // { id: "shimmer", label: "Shimmer", component: <Shimmer /> },
  { id: "accordion", label: "Accordion", component: <Accordion /> },
  // { id: "random", label: "Random", component: <Random /> },
  { id: "comments", label: "Comments", component: <Comments /> },
  // { id: "redux", label: "Redux", component: <Counter /> },
  { id: "file-explorer", label: "file-explorer", component: <FileExplorer /> },
  // { id: "comma-separator", label: "comma-separator", component: <CommaSeparator /> },
  // { id: "Practice", label: "practice", component: <Practice /> },
  { id: "table", label: "table", component: <Table /> },
  { id: "form", label: "form", component: <Form /> },
  { id: "Modal", label: "Modal", component: <Modal /> },
];

function App() {
  const [active, setActive] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <nav className="flex gap-1 border-b border-gray-200 px-4 pt-4">
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setActive(active === topic.id ? null : topic.id)}
            className={`px-5 py-2 rounded-t-lg text-sm font-medium transition-colors ${
              active === topic.id
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {topic.label}
          </button>
        ))}
      </nav>

      <main>
        {topics.map((topic) =>
          active === topic.id ? (
            <div key={topic.id}>{topic.component}</div>
          ) : null,
        )}
        {active === null && (
          <p className="text-center text-gray-400 mt-20 text-sm">
            Click a topic above to get started.
          </p>
        )}
      </main>
    </div>
  );
}

export default App;
