import React from "react";
import { useLoaderData } from "react-router";

const UserDetails = () => {
  const userData = useLoaderData();
  const { website, company } = userData;
  //   console.log(userData);
  return (
    <div>
      <h1>User Details</h1>
      <h3>{website}</h3>
      <h3>{company.name}</h3>
    </div>
  );
};

export default UserDetails;
