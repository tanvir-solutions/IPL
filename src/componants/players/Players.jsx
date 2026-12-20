import React, { use } from 'react';
import Availabls from '../Available/Availabls';

const Players = ({playerPromise}) => {
    const players = use(playerPromise);
    
    return (
        <>
        <h1 className='flex justify-center item m-5 text-3xl font-bold '>players : {players.length}</h1>

        <div className='container mx-auto  '>
            
           <Availabls players={players}/>
        </div>
        </>
    );
};

export default Players;