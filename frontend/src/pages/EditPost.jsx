import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { FaEdit, FaSave, FaArrowLeft } from "react-icons/fa";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await API.get(`/posts/${id}`);

        const loggedInUserId = user?._id || user?.id;

        if (loggedInUserId && data.author?._id !== loggedInUserId) {
          setAllowed(false);
          return;
        }

        setTitle(data.title || "");
        setSummary(data.summary || "");
        setContent(data.content || "");
        setTags(data.tags?.join(", ") || "");
      } catch (error) {
        alert("Failed to load story");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/posts/${id}`, {
        title,
        summary,
        content,
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag !== ""),
      });

      navigate(`/post/${id}`);
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card empty-state">
          <h2>Loading editor...</h2>
          <p>Please wait while we open your story.</p>
        </div>
      </div>
    );
  }

  if (!allowed) {
    return (
      <div className="container">
        <div className="card empty-state">
          <h2>Access Denied</h2>
          <p>You can edit only the stories written by you.</p>
          <Link to="/">
            <button>Go Home</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to={`/post/${id}`} className="back-link">
        <FaArrowLeft /> Back to story
      </Link>

      <div className="form-header">
        <span>
          <FaEdit /> Story Editor
        </span>
        <h1>Continue Your Story</h1>
        <p>Make changes and keep your BlogVerse story fresh.</p>
      </div>

      <div className="card form-card">
        <form onSubmit={handleSubmit}>
          <label>Story Title</label>
          <input
            type="text"
            placeholder="Give your story a memorable title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Short Summary</label>
          <input
            type="text"
            placeholder="Write a short summary to interest your readers..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            required
          />

          <label>Tags (Optional)</label>
          <input
            type="text"
            placeholder="Technology, Travel, Lifestyle"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <label>Story Content</label>
          <textarea
            placeholder="Start writing your story here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <button type="submit" className="publish-btn">
            Update Story <FaSave />
          </button>
        </form>
      </div>
    </div>
  );
}