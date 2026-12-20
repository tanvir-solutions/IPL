import React from "react";
import { FaFlag, FaUser } from "react-icons/fa";

const Availabls = ({ players }) => {
  console.log(players, "players");
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {" "}
            <FaUser></FaUser> Card Title
          </h2>
          <div className=" flex justify-between gap-2 items-center">
            <div className=" flex gap-2 items-center">
              <FaFlag></FaFlag>
              <p>Bangladesh</p>
            </div>
            <button className="btn ">All-Rounder</button>
          </div>

           <div className="divider"></div>

           <h2 className="font-bold">Rating</h2>
            <div className="flex justify-between font-bold">
                <h1>Left-Hand-Bat</h1>
                <h1>Left-Hand-Bowl</h1>
            </div>

         
          <div className="card-actions justify-between items-center">
            <p className=" font-semibold">Price: $1500000</p>
            <button className="btn ">Choose Player</button>
          </div>
        </div>
      </div>
    </div> 
  );
};

export default Availabls;
