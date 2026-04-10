import React from "react";
import { useLoaderData } from "react-router";

const PostDetails = () => {
  const useDatails = useLoaderData();
  //   console.log(useDatails);
  return (
    <div>
      <h1>{useDatails.title}</h1>
      <p>{useDatails.body}</p>
    </div>
  );
};

export default PostDetails;
