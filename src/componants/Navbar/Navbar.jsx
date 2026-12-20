import React from 'react';
import dolleimg from "../../assets/dollar 1.png"

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
         <button className="flex justify-between items-center gap-2 font-bold text-xl">
             0 Coins
        <img src={dolleimg} alt="Logo" />
        </button>
  </div>
</div>
        </div>
    );
};

export default Navbar;