import React from "react";
import { FaUser } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const Selected = ({ selectedpayers }) => {
  
  return (
    <div>
      {selectedpayers.map((Players, index) => {
        const deleteSelectedplayer=(Players)=>{
         console.log(Players, "utututuutjut")
        }
        return (
          <div
            key={index}
            className="flex items-center justify-between m-2  border p-2 rounded-2xl "
          >
            <div className="flex  justify-between  gap-3">
              <img className="h-[60px] w-[80px] rounded-2xl " src={Players.image} alt=""></img>
              <div>
                <h2 className="flex items-center gap-2 font-semibold text-xl mb-1">
                  <FaUser></FaUser>
                  {Players.name}
                </h2>
                <p>{Players.role}</p>
              </div>
            </div>
            <button className="btn mr-2 text-red-700 rounded-2xl " onClick={()=>deleteSelectedplayer(Players)}>
              <MdDeleteForever className="" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Selected;
