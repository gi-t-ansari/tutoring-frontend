import React from "react";
import { ICONS } from "../../assets";
import { FOOTER_LINKS } from "../../utils/constants";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-[#202426] grid  text-white">
      <article className="flex justify-between p-12">
        <div className="flex flex-col gap-3">
          <div className="w-20 h-20 rounded-lg overflow-hidden cursor-pointer">
            <img
              className="w-full object-cover"
              src={ICONS.LOGO}
              alt="ShopMe"
            />
          </div>
          <p className="text-base ">Shop in minutes with ShopMe</p>
        </div>
        <div className="flex flex-col gap-3">
          <h5 className="text-lg font-semibold">Support</h5>
          {FOOTER_LINKS.map((ele) => (
            <Link to={ele?.url}>
              <p className="text-base text-[#adafbe] cursor-pointer">
                {ele?.label}
              </p>
            </Link>
          ))}
        </div>
      </article>
      <article className="text-center border-t border-gray-500 py-4 text-sm">
        © 2026 ShopMe. All rights reserved.
      </article>
    </footer>
  );
};

export default Footer;
