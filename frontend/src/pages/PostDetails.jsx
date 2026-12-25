import { useCallback , useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/useAuth";
import {
  FaArrowLeft,
  FaEdit,
  FaHeart,
  FaRegHeart,
  FaTrash,
  FaEye,
  FaCommentDots,
} from "react-icons/fa";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

 const fetchPost = useCallback(async () => {
  const { data } = await API.get(`/posts/${id}`);
  setPost(data);
}, [id]);

const fetchComments = useCallback(async () => {
  const { data } = await API.get(`/comments/${id}`);
  setComments(data);
}, [id]);
useEffect(() => {
  const updateViewAndFetchData = async () => {
    const viewed = sessionStorage.getItem(`viewed-${id}`);

    if (!viewed) {
      await API.patch(`/posts/${id}/view`);
      sessionStorage.setItem(`viewed-${id}`, "true");
    }

    fetchPost();
    fetchComments();
  };

  updateViewAndFetchData();
}, [id, fetchPost, fetchComments]);
  const loggedInUserId = user?._id || user?.id;

  const isAuthor = loggedInUserId && post?.author?._id === loggedInUserId;

  const isLiked =
    loggedInUserId &&
    post?.likes?.some((likeId) => likeId.toString() === loggedInUserId);

  const handleLike = async () => {
    if (!user) {
      alert("Please login to like this blog");
      return;
    }

    await API.post(`/posts/${id}/like`);
    fetchPost();
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this story?"
    );

    if (!confirmDelete) return;

    await API.delete(`/posts/${id}`);
    navigate("/");
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to comment");
      return;
    }

    if (!commentText.trim()) {
      alert("Comment cannot be empty");
      return;
    }

    await API.post(`/comments/${id}`, {
      content: commentText,
    });

    setCommentText("");
    fetchComments();
  };

  if (!post) {
    return (
      <div className="container">
        <div className="card empty-state">
          <h2>Loading story...</h2>
          <p>Please wait while we open this story.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">
        <FaArrowLeft /> Back to stories
      </Link>

      <article className="card post-detail-card">
        <span className="tag">{post.tags?.[0] || "Story"}</span>

        <h1>{post.title}</h1>

        <div className="post-meta">
          <p>By {post.author?.username || "Unknown Author"}</p>
          <p>
            <FaEye /> {post.views} views
          </p>
        </div>

        <p className="post-content">{post.content}</p>

        <div className="post-actions">
          <button onClick={handleLike} className="like-btn">
            {isLiked ? <FaHeart /> : <FaRegHeart />}
            {post.likes.length} Likes
          </button>

          {isAuthor && (
            <div className="author-actions">
              <Link to={`/edit/${post._id}`}>
                <button className="edit-btn">
                  <FaEdit /> Edit
                </button>
              </Link>

              <button onClick={handleDelete} className="delete-btn">
                <FaTrash /> Delete
              </button>
            </div>
          )}
        </div>
      </article>

      <section className="card comments-card">
        <h2>
          <FaCommentDots /> Comments
        </h2>

        {user ? (
          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              placeholder="Write your comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />

            <button type="submit">Post Comment</button>
          </form>
        ) : (
          <p className="login-note">
            Please <Link to="/login">login</Link> to add a comment.
          </p>
        )}

        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first one!</p>
          ) : (
            comments.map((comment) => (
              <div className="comment-box" key={comment._id}>
                <h4>{comment.author?.username || "Unknown User"}</h4>
                <p>{comment.content}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}