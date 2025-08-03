import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const Layout = () => {
  return (
    <div>
      <Navbar />
      <main className=" mt-15">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
