import React, { use, useState } from "react";
import Availabls from "../Available/Availabls";
import Selected from "../Selected/Selected";

const Players = ({ playerPromise, setCoin, coin }) => {
  const players = use(playerPromise);
  const [selected, setSelected] = useState("available");
  console.log(selected);
  const [selectedpayers,setselectedplayer] =useState([])
  
  return (
    <>
      <div className="  container mx-auto my-[40px] ">
        <div className="flex justify-between  items-center  mb-[20px]">
          {selected === "available" ? (
            <h2 className=" font-bold text-2xl">Available Players</h2>
          ) : (
            <h2 className=" font-bold text-2xl">Selected Players ({selectedpayers.length}/{players.length})</h2>
          )}
          <div className="">
            <button
              onClick={() => setSelected("available")}
              className={`rounded-r-none rounded-l-xl btn ${selected === "available" ? "bg-[#E7FE29]" : "bg-none"}  `}
            >
              Available
            </button>
            <button
              onClick={() => setSelected("Selected")}
              className={`rounded-l-none rounded-r-xl btn ${selected === "Selected" ? "bg-[#E7FE29]" : "bg-none"}`}
            >
              Selected ({selectedpayers.length})
            </button>
          </div>
        </div>
        {selected === "available" ? (
          <Availabls
            coin={coin}
            setCoin={setCoin}
            players={players}
            setselectedplayer={setselectedplayer}
           selectedpayers={selectedpayers} 
          />
        ) : (
         <Selected selectedpayers={selectedpayers} setselectedplayer={setselectedplayer}  coin={coin}
            setCoin={setCoin} />
        )}
      </div>
    </>
  );
};

export default Players;
