import React from "react";
import { Outlet } from "react-router";
import Headers from "./Headers";
import Footer from "./Footer";
import SideBar from "./SideBar";
import "./Root.css";

const Root = () => {
  return (
    <div>
      <Headers></Headers>
      <div className="root-main">
        <SideBar></SideBar>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
