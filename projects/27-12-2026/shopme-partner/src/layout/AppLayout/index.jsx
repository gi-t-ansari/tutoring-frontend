import React from "react";
import { Sidebar } from "../../components";

const AppLayout = ({ children }) => {
  return (
    <main className="w-screen h-screen flex">
      <Sidebar />
      <div className="flex-1">{children}</div>
    </main>
  );
};

export default AppLayout;
