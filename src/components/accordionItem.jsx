import { react } from "react";
export default function AccordionItem({ item, openIndex, setOpenIndex }) {
  return (
    <div className="flex flex-col w-[600px]  " onClick={setOpenIndex}>
      <div className="text-2xl bg-gray-200 px-2 p-1 flex justify-between">
        {item.header}
        <div>icon</div>
      </div>
      <div className={`px-2 p-1 ${openIndex ? "" : "hidden"} `}>
        {item.description}
      </div>
    </div>
  );
}
