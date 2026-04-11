import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const PostDetails = () => {
  const useDatails = useLoaderData();
  //   console.log(useDatails);
  const navigate = useNavigate();
  return (
    <div>
      <h1>{useDatails.title}</h1>
      <p>{useDatails.body}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default PostDetails;
//
