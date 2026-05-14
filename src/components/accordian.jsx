import { react, useState } from "react";

import AccordionItem from "./accordionItem.jsx";

export default function Accordion() {
  const data = [
    {
      id: 1,
      header: "first heading",
      description:
        "FIrts heading desciption is as follows that i am the biggest star of this world and i will become king of the universe this year",
    },
    {
      id: 2,
      header: "Second heading",
      description:
        "FIrts heading desciption is as follows that i FIrts heading desciption is as follows that i am the biFIrts heading desciption is as follows that i am the bi am the biggest star of this world and i will become king of the universe this year",
    },
    {
      id: 3,
      header: "Third heading",
      description:
        "FIrts heading desciption is as follows that i am the biggest star of this world and is as follows that i am the biggest star of this world anis as follows that i am the biggest star of this world an i will become king of the universe this year",
    },
  ];

  const [openIndex, setOpenIndex] = useState(-1);
  return (
    <div className="flex items-center justify-center my-20">
      <div className="flex flex-col gap-2">
        {data.map((ele, index) => (
          <AccordionItem
            item={ele}
            openIndex={index == openIndex}
            setOpenIndex={() => {
              index == openIndex ? setOpenIndex(-1) : setOpenIndex(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}
