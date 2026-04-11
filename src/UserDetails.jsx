import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const UserDetails = () => {
  const userData = useLoaderData();
  const { website, company } = userData;
  //   console.log(userData);
  const navigate = useNavigate();
  return (
    <div>
      <h1>User Details</h1>
      <h3>{website}</h3>
      <h3>{company.name}</h3>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default UserDetails;
