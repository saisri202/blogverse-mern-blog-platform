import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  FaArrowRight,
  FaPenNib,
  FaBookOpen,
  FaUserEdit,
} from "react-icons/fa";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await API.get("/posts");
        setPosts(data.posts);
      } catch (error) {
        console.log("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            <FaPenNib /> Modern Blogging Platform
          </span>

          <h1>Every Story Deserves a Voice.</h1>

         <p>
Share your thoughts, experiences, and creativity with the world through a modern blogging platform.
</p>
          {user ? (
            <Link to="/create">
              <button>
                Write Your Story <FaArrowRight />
              </button>
            </Link>
          ) : (
            <Link to="/register">
              <button>
                Start Writing <FaArrowRight />
              </button>
            </Link>
          )}
        </div>
      </section>

      <div className="container">
       <div className="section-title">
  <span>
    <FaBookOpen /> Latest Stories
  </span>

  <h1>Discover Stories</h1>
</div>

        {loading ? (
          <div className="card empty-state">
            <h2>Loading blogs...</h2>
            <p>Please wait while we fetch the latest stories.</p>
          </div>
        ) : posts.length === 0 ? (
      <div className="card empty-state">
  <FaUserEdit />

  <h2>Your Story Starts Here ✨</h2>

  <p>
    BlogVerse is waiting for its first story.
    Share your ideas, experiences, knowledge or creativity with the world.
  </p>

  <Link to={user ? "/create" : "/register"}>
    <button>Write Your First Blog</button>
  </Link>
</div>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => (
              <div className="card blog-card" key={post._id}>
                <span className="tag">{post.tags?.[0] || "Blog"}</span>

                <h2>{post.title}</h2>

                <p className="summary">
                  {post.summary?.length > 120
                    ? post.summary.substring(0, 120) + "..."
                    : post.summary}
                </p>

                <div className="card-footer">
                  <p className="author">
                    By {post.author?.username || "Unknown Author"}
                  </p>

                  <Link to={`/post/${post._id}`} className="read-link">
                    Read More <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}