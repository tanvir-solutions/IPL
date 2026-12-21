import React from "react";
import dolleimg from "../../assets/dollar 1.png";
import logo from "../../assets/logo-footer.png";


const Navbar = ({coin}) => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm mb-6">
        <div className="flex-1">
          <a className=" text-xl">
            <img className="w-15" src={logo} alt="" srcset="" />
          </a>
        </div>
        <div className="flex-none">
          <button className="flex justify-between items-center gap-2 font-bold text-xl">
           {coin}coins
            <img src={dolleimg} alt="Logo" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
