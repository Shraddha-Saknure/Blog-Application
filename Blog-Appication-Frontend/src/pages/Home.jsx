import PostList from "../components/PostList";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-group">
          <div>
            <p className="brand-title">Blog Control</p>
            <p className="brand-subtitle">Streamline your posts with command center style, rich previews, and rapid publishing.</p>
          </div>
        </div>

        <Link to="/create" className="nav-btn">
          + Create Post
        </Link>
      </header>

      <section className="hero-panel">
        <div className="hero-copy">
          <h2>Dashboard for your blog content.</h2>
          <p>
            Manage posts with a high-tech interface built for speed, clarity, and modern developer workflows.
            Monitor your feed, edit entries instantly, and keep content fresh with a polished system design.
          </p>
        </div>


      </section>

      <section className="card-panel" style={{ marginTop: "1.5rem" }}>
        <h2 style={{ margin: 0, fontSize: "1.6rem", marginBottom: "1rem" }}>Latest posts</h2>
        <PostList />
      </section>
    </main>
  );
}

export default Home;
