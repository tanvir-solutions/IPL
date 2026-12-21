// Availabls.jsx
import React from "react";
import Card from "../ui/Card";

const Availabls = ({ players }) => {
  const list = Array.isArray(players) ? players : [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {list.map((player, ) => (
        <Card  player={player} key={player.id} />
      ))}
    </div>
  );
};

export default Availabls;