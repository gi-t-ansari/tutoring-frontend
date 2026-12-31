import React from "react";
import { ICONS } from "../../assets";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <main className="w-screen h-screen  p-3 bg-[#f8f5f2] flex gap-3">
      {/* ------------- LOGIN & SIGNUP LEFT SIDE ---------------------- */}
      <div className="flex-1 flex justify-center items-center bg-white rounded-xl max-lg:hidden">
        <div className="w-1/2 lg:w-2/3 overflow-hidden">
          <img className="w-full object-cover" src={ICONS.LOGO} alt="ShopMe" />
        </div>
      </div>

      {/* ----------------- LOGIN & SIGNUP RIGHT SCREEN ------------- */}
      <Outlet />
    </main>
  );
};

export default AuthLayout;
