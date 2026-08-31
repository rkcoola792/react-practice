import { useState } from "react";
export default function FileExplorer() {
  const fileExplorerData = [
    {
      id: "1",
      name: "src",
      isFolder: true,
      children: [
        {
          id: "2",
          name: "components",
          isFolder: true,
          children: [
            {
              id: "3",
              name: "Header.jsx",
              isFolder: false,
            },
            {
              id: "4",
              name: "Sidebar.jsx",
              isFolder: false,
            },
            {
              id: "5",
              name: "Button",
              isFolder: true,
              children: [
                {
                  id: "6",
                  name: "Button.jsx",
                  isFolder: false,
                },
                {
                  id: "7",
                  name: "Button.css",
                  isFolder: false,
                },
              ],
            },
          ],
        },
        {
          id: "8",
          name: "pages",
          isFolder: true,
          children: [
            {
              id: "9",
              name: "Home.jsx",
              isFolder: false,
            },
            {
              id: "10",
              name: "About.jsx",
              isFolder: false,
            },
          ],
        },
        {
          id: "11",
          name: "utils",
          isFolder: true,
          children: [
            {
              id: "12",
              name: "helper.js",
              isFolder: false,
            },
            {
              id: "13",
              name: "constants.js",
              isFolder: false,
            },
          ],
        },
        {
          id: "14",
          name: "App.jsx",
          isFolder: false,
        },
        {
          id: "15",
          name: "index.js",
          isFolder: false,
        },
      ],
    },
    {
      id: "16",
      name: "public",
      isFolder: true,
      children: [
        {
          id: "17",
          name: "favicon.ico",
          isFolder: false,
        },
        {
          id: "18",
          name: "logo.png",
          isFolder: false,
        },
      ],
    },
    {
      id: "19",
      name: "package.json",
      isFolder: false,
    },
    {
      id: "20",
      name: "README.md",
      isFolder: false,
    },
  ];

  const List = ({ data }) => {
    const [openFolder, setIsOpenFolder] = useState(false);
    return (
      <div className="ml-3">
        <div>
          {data.isFolder && (
            <span onClick={() => setIsOpenFolder((prev) => !prev)}>
              {openFolder ? "-" : "+"}
            </span>
          )}
          <span>{data.name}</span>
        </div>
        {openFolder && data?.children?.map((node) => <List data={node}></List>)}
      </div>
    );
  };
  return (
    <div>
      File exploreer
      {fileExplorerData?.map((data) => (
        <List data={data}></List>
      ))}
    </div>
  );
}
