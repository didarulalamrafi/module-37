import React from "react";
import { useLoaderData } from "react-router";
import Post from "./Post";

const Posts = () => {
  const postData = useLoaderData();
  console.log(postData);
  return (
    <div>
      <h1>Post page: {postData.length}</h1>
      {postData.map((post) => (
        <Post post={post} key={post.id}></Post>
      ))}
    </div>
  );
};

export default Posts;
