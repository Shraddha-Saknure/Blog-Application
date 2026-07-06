import { useEffect, useState } from "react";
import { getPost, updatePost } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const res = await getPost(id);
        setPost(res.data);
      } catch {
        setError("Failed to load post.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!post.title.trim() || !post.content.trim() || !post.author.trim()) {
      setError("All fields are required.");
      return;
    }

    try {
      setSubmitting(true);
      await updatePost(id, post);
      navigate("/");
    } catch {
      setError("Failed to update post.");
      setSubmitting(false);
    }
  };

  if (loading) return <p className="loading-state">Loading post...</p>;

  return (
    <div className="app-shell" style={{ paddingTop: "2rem" }}>
      <form onSubmit={handleSubmit} className="form-panel">
        <h2>Edit Post</h2>

        {error && <p className="error-message">{error}</p>}

        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={post.title}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-field">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            rows="7"
            value={post.content}
            onChange={handleChange}
            className="form-textarea"
          />
        </div>

        <div className="form-field">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            value={post.author}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={submitting} className="btn-primary">
            <span className="btn-icon">✓</span>
            <span className="btn-text">{submitting ? "Updating..." : "Update Post"}</span>
          </button>
          <button type="button" onClick={() => navigate("/")} disabled={submitting} className="btn-secondary">
            <span className="btn-icon">✕</span>
            <span className="btn-text">Cancel</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPost;