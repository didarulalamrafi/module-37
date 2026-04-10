import React from "react";
import { Link, NavLink } from "react-router";

const Headers = () => {
  return (
    <nav className="header-link">
      <NavLink to={"/"}>Home</NavLink>
      <NavLink to={"/mobiles"}>Mobiles</NavLink>
      <NavLink to={"/laptops"}>Laptops</NavLink>
      <NavLink to={"/contract"}>contract</NavLink>
      <NavLink to={"/users"}>Users</NavLink>
      <NavLink to={"/users2"}>Users2</NavLink>
      <NavLink to={"/posts"}>Posts</NavLink>

      {/* <a href="/">Home</a>
      <a href="mobiles">Mobiles</a>
      <a href="laptops">Laptop</a>
      <a href="contract">contract</a> */}
    </nav>
  );
};

export default Headers;
