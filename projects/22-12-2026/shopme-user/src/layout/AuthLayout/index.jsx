import React from "react";
import { ICONS } from "../../assets";

const AuthLayout = ({ children }) => {
  return (
    <main className="w-screen h-screen  p-3 bg-[#f8f5f2] flex gap-3">
      <div className="flex-1 flex justify-center items-center bg-white rounded-xl">
        <div className="w-1/2 overflow-hidden">
          <img className="w-full object-cover" src={ICONS.LOGO} alt="ShopMe" />
        </div>
      </div>
      {children}
    </main>
  );
};

export default AuthLayout;
