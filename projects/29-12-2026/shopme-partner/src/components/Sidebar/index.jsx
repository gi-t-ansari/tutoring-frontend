import React from "react";
import { ICONS } from "../../assets";
import { Link, useLocation } from "react-router-dom";
import { SIDEBAR_OPTIONS } from "../../utils/constants";
import { CgLogOut } from "react-icons/cg";

const Sidebar = () => {
  const { pathname } = useLocation();

  const handleLogout = () => {
    // localStorage.clear();
    // const iseLogged = localStorage.getItem("isLoggedIn");
    // console.log(iseLogged);
    // localStorage.removeItem("email");
  };

  return (
    <aside className="w-60 h-screen flex flex-col px-2">
      <Link to={"/"}>
        <article className="w-16 h-16 overflow-hidden mx-auto my-2 cursor-pointer ">
          <img
            className="w-full object-cover"
            src={ICONS.LOGO}
            alt="ShopMe Partner"
          />
        </article>
      </Link>
      <article className="flex-1 ">
        {SIDEBAR_OPTIONS.map((ele) => (
          <Link to={ele.url}>
            <div
              className={`flex items-center gap-2 px-4 py-2 text-base rounded-lg hover:text-[#ff6255] hover:bg-[#fef0ec] ${pathname === ele.url ? "text-[#ff6255] font-semibold bg-[#fef0ec]" : "text-inherit"}`}
            >
              {pathname === ele.url ? (
                <ele.selectedIcon className="text-xl" />
              ) : (
                <ele.icon className="text-xl" />
              )}
              <span>{ele.label}</span>
            </div>
          </Link>
        ))}
      </article>
      <article
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 text-base rounded-lg hover:text-[#ff6255] hover:bg-[#fef0ec] cursor-pointer"
      >
        <CgLogOut className="text-xl" />
        <span>Logout</span>
      </article>
    </aside>
  );
};

export default Sidebar;
