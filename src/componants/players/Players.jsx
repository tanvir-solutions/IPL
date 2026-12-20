import React, { use } from 'react';
import Availabls from '../Available/Availabls';

const Players = ({playerPromise}) => {
    const players = use(playerPromise);
    
    return (
        <div className='container mx-auto'>
            players : {players.length}
           <Availabls players={players}/>
        </div>
    );
};

export default Players;