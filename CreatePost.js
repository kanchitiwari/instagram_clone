import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();

  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/posts",
        { imageUrl, caption },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      navigate("/feed");
    } catch (err) {
      alert("Failed to create post");
    }
  };

  return (
    <div className="centered">
  <div className="card create-post-card">
    <h2 className="auth-title">Create Post</h2>

    <form onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <input
        className="input"
        type="text"
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button className="button button-primary">
        Post
      </button>
    </form>
  </div>
</div>

  );
}

export default CreatePost;
