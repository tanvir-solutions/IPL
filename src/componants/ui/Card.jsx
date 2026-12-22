// ui/card.jsx
import { useState } from "react";
import { FaFlag, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const Card = ({ player, setCoin, coin ,setselectedplayer,selectedpayers}) => {
  if (!player) return null;
  const [ischoose, setChoos] = useState(false);
  const handelChoosplayer = () => {
    let newCoin = coin - player.price
    if(newCoin >= 0){
        setCoin(coin - player.price);
    }else{
        toast.error("Not Enough Coin to Parchase player")
        return
    }
      
      toast(`${player.name} is selected`)
      setChoos(true);
      setselectedplayer([...selectedpayers, player])
  };

  return (
    <div className="flex flex-1 card bg-base-100 w-full shadow-sm">
      <div>
        <figure>
          <img
            className="w-80 h-70 rounded-2xl mt-1"
            src={player.image}
            alt={player.name ?? "Player"}
          />
        </figure>
      </div>
      <div className="card-body">
        <h2 className="card-title">
          <FaUser /> {player.name}
        </h2>
        <div className="flex justify-between gap-2 items-center">
          <div className="flex gap-2 items-center">
            <FaFlag />
            <p>{player.country}</p>
          </div>
          <button className="btn">{player.role}</button>
        </div>

        <div className="divider"></div>

        <h2 className="font-bold">Rating : {player.rating}</h2>
        <div className="flex justify-between font-bold">
          <h1>{player.battingStyle}</h1>
          <h1>{player.bowlingStyle}</h1>
        </div>

        <div className="card-actions justify-between items-center">
          <p className="font-semibold">Price: ${player.price}</p>
          <button
            className="btn"
            onClick={handelChoosplayer}
            disabled={ischoose}
          >
            {ischoose ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
