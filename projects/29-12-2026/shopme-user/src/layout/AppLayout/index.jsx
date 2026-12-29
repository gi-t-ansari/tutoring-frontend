import React from "react";
import { Footer, Header } from "../../components";

const AppLayout = ({ children }) => {
  return (
    <main className="h-screen w-screen">
      <Header />
      {children}
      <Footer />
    </main>
  );
};

export default AppLayout;
