import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { FaPenNib, FaPaperPlane } from "react-icons/fa";

export default function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post("/posts", {
        title,
        summary,
        content,
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag !== ""),
      });

      navigate(`/post/${data._id}`);
    } catch (error) {
      alert(error.response?.data?.message || "Post creation failed");
    }
  };

  return (
    <div className="container">
      <div className="form-header">
        <span>
          <FaPenNib /> Create a New Story
        </span>
     <h1>Write Your Story</h1>
        <p>Every great story begins with a single idea. Share yours with BlogVerse.</p>
      </div>

      <div className="card form-card">
        <form onSubmit={handleSubmit}>
          <label>Blog Title</label>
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

          <label>Blog Content</label>
          <textarea
            placeholder="Start writing your story here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <button type="submit" className="publish-btn">
            Publish Story <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  );
}