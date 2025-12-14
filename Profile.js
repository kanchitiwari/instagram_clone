import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
// eslint-disable-next-line react-hooks/exhaustive-deps
const fetchProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setUser(res.data.user);
      setPosts(res.data.posts);
      setIsFollowing(res.data.isFollowing);
    } catch (err) {
      alert("Failed to load profile");
    }
  };
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchProfile();
  }, [navigate, fetchProfile]);

  

  const toggleFollow = async () => {
    try {
      const url = isFollowing
        ? `http://localhost:5000/users/${id}/unfollow`
        : `http://localhost:5000/users/${id}/follow`;

      await axios.post(
        url,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setIsFollowing(!isFollowing);
    } catch (err) {
      alert("Action failed");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
  <div className="profile-header">
    <div>
      <div className="profile-username">{user.username}</div>

      <div className="profile-stats">
        <span>Followers: {user.followers.length}</span>
        <span>Following: {user.following.length}</span>
      </div>
    </div>

    <button
      className="button button-primary"
      onClick={toggleFollow}
    >
      {isFollowing ? "Unfollow" : "Follow"}
    </button>
  </div>

  <div className="profile-posts">
    {posts.map((post) => (
      <img
        key={post._id}
        src={post.imageUrl}
        alt=""
      />
    ))}
  </div>
</div>

  );
}

export default Profile;
