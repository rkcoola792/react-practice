import { useState, useEffect, useCallback } from "react";
import ShimmerUi from "./shimmerUi";

const LIMIT = 10;

export default function InfiniteScroll() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPosts = useCallback(async () => {
    // to avoaid duplicate calls as when you are on the bottom event can trigger mutiple handscroll event
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://dummyjson.com/posts?limit=${LIMIT}&skip=${posts.length}`,
      );
      const json = await res.json();
      setPosts((prev) => [...prev, ...json.posts]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [posts.length, loading]);

  const handleScroll = useCallback(() => {
    if (
      window.scrollY + window.innerHeight >=
      document.body.scrollHeight - 100
    ) {
      fetchPosts();
    }
  }, [fetchPosts]);

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {posts.map((post) => (
        <div key={post.id} className="bg-gray-100 rounded-lg p-4 shadow-sm">
          <h2 className="text-lg font-semibold capitalize">{post.title}</h2>
          <p className="text-sm text-gray-600 mt-2 line-clamp-3">{post.body}</p>
        </div>
      ))}
      {loading && <ShimmerUi></ShimmerUi>}
    </div>
  );
}
