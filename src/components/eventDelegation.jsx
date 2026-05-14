import React, { useEffect } from "react";

export default function Event() {

  useEffect(() => {
    const posts = document.getElementById("posts");

    const handleClick = (e) => {
      if (e.target.classList.contains("edit-btn")) {
        console.log("Edit clicked");
      }

      if (e.target.classList.contains("delete-btn")) {
        console.log("Delete clicked");
      }

      if (e.target.classList.contains("like-btn")) {
        console.log("Like clicked");
      }
    };

    posts.addEventListener("click", handleClick);

    // cleanup
    return () => {
      posts.removeEventListener("click", handleClick);
    };

  }, []);

  return (
    <div id="posts">
      <div className="card flex gap-2">
        <button className="edit-btn">Edit</button>
        <button className="delete-btn">Delete</button>
        <button className="like-btn">Like</button>
      </div>
    </div>
  );
}