import React, { use, useState } from 'react';
import Availabls from '../Available/Availabls';

const Players = ({playerPromise}) => {
    const players = use(playerPromise);
    const [selected,setSelected] = useState("available")
    console.log(selected)
    return (
        <>
        <div className='  container mx-auto my-[40px] '>
          <div className='flex justify-between  items-center  mb-[20px]'>
              <h2 className=' font-bold text-2xl'>Available Players</h2>
              <div className=''>
                <button className={`rounded-l-xl btn ${selected === "available"?"bg-[#E7FE29]":"bg-red-400"}  btn-accent`}>Available</button>
                <button className="rounded-r-xl btn ">Selected (0)</button>
              </div>
          </div>
           <Availabls players={players}/>
        </div>
        </>
    );
};

export default Players;