import { useEffect, useState } from "react";
import { getPosts, deletePost } from "../services/api";
import { Link } from "react-router-dom";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await deletePost(id);
      // ✅ Optimistic UI — no need to re-fetch
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Failed to delete post. Please check your network and try again.");
    }
  };

  useEffect(() => {
    let active = true;

    const fetchPosts = async () => {
      try {
        const res = await getPosts();
        const payload = res.data;
        const postsArray = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.posts)
          ? payload.posts
          : null;

        if (!Array.isArray(postsArray)) {
          throw new Error("Invalid posts response format");
        }

        if (active) setPosts(postsArray);
      } catch (err) {
        console.error(err);
        if (active) setError("Failed to load posts.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchPosts();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p className="loading-state">Loading posts...</p>;
  if (error) return <p className="error-state">{error}</p>;
  if (!posts.length) return <p className="empty-state">No posts available yet. Add one to activate the dashboard.</p>;

  return (
    <div className="post-shell">
      {posts.map((post) => (
        <article key={post.id} className="post-card">
          <div>
            <h3 className="post-title">{post.title}</h3>
            <p className="post-description">{post.content}</p>
          </div>

          <div className="post-meta">
            <span className="post-author">By {post.author || "unknown"}</span>
            <div className="card-actions">
              <Link to={`/edit/${post.id}`} className="action-btn btn-edit">
                <span className="btn-icon">✎</span>
                <span className="btn-text">Edit</span>
              </Link>
              <button type="button" onClick={() => handleDelete(post.id)} className="action-btn btn-delete">
                <span className="btn-icon">✕</span>
                <span className="btn-text">Remove</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default PostList;