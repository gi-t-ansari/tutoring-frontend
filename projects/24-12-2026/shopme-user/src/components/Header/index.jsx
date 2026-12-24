import React from "react";
import { ICONS } from "../../assets";
import { IoIosMenu } from "react-icons/io";

const Header = () => {
  return (
    <header className="flex justify-between items-center px-12 py-1 border-b">
      <article className="w-16 h-16 overflow-hidden cursor-pointer">
        <img className="w-full object-cover" src={ICONS.LOGO} alt="ShopMe" />
      </article>
      <article className="flex gap-4 items-center">
        <button className="text-lg font-semibold bg-[#ff6255] py-2 px-4 rounded-full text-white cursor-pointer">
          Register as Partner
        </button>
        <div className="w-8 h-8 rounded-full border border-gray-300 flex justify-center items-center cursor-pointer">
          <IoIosMenu className="text-lg" />
        </div>
      </article>
    </header>
  );
};

export default Header;
