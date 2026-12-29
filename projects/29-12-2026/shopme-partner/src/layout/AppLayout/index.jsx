import React from "react";
import { Sidebar } from "../../components";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <main className="w-screen h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <Outlet />
      </div>
    </main>
  );
};

export default AppLayout;
