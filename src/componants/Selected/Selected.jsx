import React from "react";
import { FaUser } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const Selected = ({ selectedpayers, setselectedplayer, coin,
            setCoin }) => {
    
  console.log(selectedpayers, "utututuutjut");

  const deleteSelectedplayer = (Players) => {
    console.log(selectedpayers,"selected player")
    const filterplayer = selectedpayers.filter(
      (deletPlayer) => deletPlayer.name !== Players.name,
    );
    console.log(filterplayer, "filterplayer");
    setselectedplayer(filterplayer);
    console.log(coin)
    console.log(Players.price)
    setCoin(coin + Players.price);

  };

  return (
    <div>
      {selectedpayers.length === 0?<div className="m-20 grid gap-5">
        <h2 className="text-center items-center text-3xl font-semibold">No Data Available</h2>
        <p className="text-center text-xl">Go To Available ti select players</p>
      </div>
      :  selectedpayers.map((Players, index) => {
        return (
          <div
            key={index}
            className="flex items-center justify-between m-2  border p-2 rounded-2xl "
          >
            <div className="flex  justify-between  gap-3">
              <img
                className="h-[60px] w-[80px] rounded-2xl "
                src={Players.image}
                alt=""
              ></img>
              <div>
                <h2 className="flex items-center gap-2 font-semibold text-xl mb-1">
                  <FaUser></FaUser>
                  {Players.name}
                </h2>
                <p>{Players.role}</p>
              </div>
            </div>
            <button
              className="btn mr-2 text-red-700 rounded-2xl "
              onClick={() => deleteSelectedplayer(Players)}
            >
              <MdDeleteForever className="" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Selected;
