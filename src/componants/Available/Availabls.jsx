// Availabls.jsx
import React from "react";
import Card from "../ui/Card";

const Availabls = ({ players,setCoin,coin,selectedpayers,setselectedplayer}) => {
  const list = Array.isArray(players) ? players : [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {list.map((player, ) => (
        <Card coin={coin} player={player} key={player.id} setCoin={setCoin} selectedpayers={selectedpayers} setselectedplayer={setselectedplayer} />
      ))}
    </div>
  );
};

export default Availabls;