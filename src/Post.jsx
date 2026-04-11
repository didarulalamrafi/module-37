import React from "react";
import { Link } from "react-router";

const Post = ({ post }) => {
  const { id, title, body } = post;
  return (
    <div className="user-card">
      <h1>{title}</h1>
      <p>{body}</p>
      <Link to={`/posts/${id}`}>
        <button>Show More</button>
      </Link>
    </div>
  );
};

export default Post;
