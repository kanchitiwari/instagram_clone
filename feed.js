import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Feed() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
const [commentText, setCommentText] = useState({});

// eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchFeed();
  }, [navigate]);

  const fetchFeed = async () => {
    try {
      const res = await axios.get("http://localhost:5000/posts/feed", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setPosts(res.data);
    } catch (err) {
      alert("Failed to load feed");
    }
  };

  const likePost = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/posts/${id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      fetchFeed();
    } catch (err) {
      alert("Like failed");
    }
  };
const addComment = async (postId) => {
  try {
    await axios.post(
      `http://localhost:5000/posts/${postId}/comment`,
      { text: commentText[postId] },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    setCommentText({ ...commentText, [postId]: "" });
    fetchFeed();
  } catch (err) {
    alert("Comment failed");
  }
};


  return (
    <div className="container">
  <h2 className="feed-title">Home Feed</h2>

  {posts.map((post) => (
    <div className="post-card" key={post._id}>
      <img
        className="post-image"
        src={post.imageUrl}
        alt=""
      />

      <div className="post-body">
        <p className="post-caption">{post.caption}</p>

        <div className="post-actions">
          <button
            className="button button-secondary"
            onClick={() => likePost(post._id)}
          >
            Like
          </button>

          <span className="like-count">
            Likes: {post.likes.length}
          </span>
        </div>

        <div className="comment-box">
          <input
            className="input comment-input"
            placeholder="Add a comment..."
          />
          <button className="button button-primary">
            Post
          </button>
        </div>
      </div>
    </div>
  ))}
</div>

  );
}

export default Feed;
