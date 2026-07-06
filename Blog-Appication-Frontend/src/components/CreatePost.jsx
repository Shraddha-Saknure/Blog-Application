import { useState } from "react";
import { createPost } from "../services/api";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();

  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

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
      await createPost(post);
      navigate("/");
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || "Failed to create post. Please try again.";
      setError(message);
      setSubmitting(false);
    }
  };

  return (
    <div className="app-shell" style={{ paddingTop: "2rem" }}>
      <form onSubmit={handleSubmit} className="form-panel">
        <h2>Create New Post</h2>

        {error && <p className="error-message">{error}</p>}

        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={post.title}
            placeholder="Post headline"
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-field">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            value={post.content}
            rows="7"
            placeholder="Describe the article..."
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
            placeholder="Your name or system identity"
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <button type="submit" disabled={submitting} className="btn-primary">
          <span className="btn-icon">✎</span>
          <span className="btn-text">{submitting ? "Publishing..." : "Publish Post"}</span>
        </button>
      </form>
    </div>
  );
}

export default CreatePost;