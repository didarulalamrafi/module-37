import React, { useState } from "react";
import { Link } from "react-router";

const User = ({ user }) => {
  const [showInfo, setshowInfo] = useState(false);
  //   console.log(user);
  const { id, name, username, address, email, phone } = user;
  return (
    <div className="user-card">
      <h1>{id}</h1>
      <h1>{name}</h1>
      <p>{username}</p>
      <p>{email}</p>
      <p>{phone}</p>
      <p>{address.city}</p>
      <Link to={`/user/${id}`}>Show Details</Link>
      <button onClick={() => setshowInfo(!showInfo)}>
        {showInfo ? "Hide info" : "show info"}
      </button>
    </div>
  );
};

export default User;
